// System diagrams for project detail pages.
// Layout is a grid: `col` is a node column (1-based); edges sit in the gap
// after node column `gap`. Rows are shared by nodes, edges, and groups.

export interface ArchNode {
  id: string
  label: string
  sub?: string
  col: number
  row: number
  rowSpan?: number
  highlight?: boolean
}

export interface ArchEdge {
  gap: number
  row: number
  label?: string
  dir?: 'right' | 'left' | 'both'
}

export interface ArchGroup {
  label: string
  col: number
  colEnd?: number
  row: number
  rowSpan?: number
}

export interface ArchDiagram {
  columns: number
  rows: number
  nodes: ArchNode[]
  edges: ArchEdge[]
  groups?: ArchGroup[]
}

const balegh: ArchDiagram = {
  columns: 4,
  rows: 4,
  groups: [{ label: 'AWS · Docker Compose', col: 2, colEnd: 4, row: 1, rowSpan: 4 }],
  nodes: [
    { id: 'browser', label: 'Browser', sub: 'Arabic RTL · student & admin', col: 1, row: 2, rowSpan: 2, highlight: true },
    { id: 'nginx', label: 'Nginx', sub: 'reverse proxy · TLS', col: 2, row: 1, rowSpan: 4 },
    { id: 'ssr', label: 'Angular 20', sub: 'SSR + hydration', col: 3, row: 1 },
    { id: 'api', label: 'ASP.NET Core 10', sub: 'Identity · Student · Admin · Jobs', col: 3, row: 2, rowSpan: 3 },
    { id: 'pg', label: 'PostgreSQL', sub: 'source of truth', col: 4, row: 2 },
    { id: 'redis', label: 'Redis', sub: 'cache · rate limits', col: 4, row: 3 },
    { id: 's3', label: 'Amazon S3', sub: 'files & media', col: 4, row: 4 },
  ],
  edges: [
    { gap: 1, row: 2, label: 'HTTPS', dir: 'right' },
    { gap: 1, row: 3, label: 'HTML', dir: 'left' },
    { gap: 2, row: 1, label: 'pages', dir: 'right' },
    { gap: 2, row: 2, label: '/api', dir: 'right' },
    { gap: 3, row: 2, label: 'EF Core', dir: 'right' },
    { gap: 3, row: 3, label: 'cache', dir: 'both' },
    { gap: 3, row: 4, label: 'files', dir: 'right' },
  ],
}

const nabra: ArchDiagram = {
  columns: 5,
  rows: 3,
  groups: [{ label: 'Sherpa ONNX · background isolates', col: 3, colEnd: 4, row: 1, rowSpan: 3 }],
  nodes: [
    { id: 'input', label: 'Media input', sub: 'mic · file · share sheet', col: 1, row: 2, highlight: true },
    { id: 'decode', label: 'Android decoder', sub: '16 kHz mono PCM', col: 2, row: 1, rowSpan: 3 },
    { id: 'emb', label: 'Speaker embeddings', sub: 'CAM++ 75% · ResNet34 25%', col: 3, row: 1 },
    { id: 'asr', label: 'Quran ASR', sub: 'Conformer-CTC INT8', col: 3, row: 3 },
    { id: 'svm', label: 'RBF-SVM', sub: 'float16 QSVM v3', col: 4, row: 1 },
    { id: 'align', label: 'Smith-Waterman', sub: 'n-gram index · Uthmani text', col: 4, row: 3 },
    { id: 'ui', label: 'Result + history', sub: 'reciter · surah · ayahs', col: 5, row: 1, rowSpan: 3 },
  ],
  edges: [
    { gap: 1, row: 2, label: 'decode', dir: 'right' },
    { gap: 2, row: 1, label: 'PCM', dir: 'right' },
    { gap: 2, row: 3, label: 'PCM', dir: 'right' },
    { gap: 3, row: 1, label: '768-d', dir: 'right' },
    { gap: 3, row: 3, label: 'tokens', dir: 'right' },
    { gap: 4, row: 1, label: 'reciter', dir: 'right' },
    { gap: 4, row: 3, label: 'ayahs', dir: 'right' },
  ],
}

const taqyeem: ArchDiagram = {
  columns: 5,
  rows: 3,
  groups: [{ label: 'Docker Compose', col: 2, colEnd: 4, row: 1, rowSpan: 3 }],
  nodes: [
    { id: 'web', label: 'Web app', sub: 'Angular 22 · RTL', col: 1, row: 1, highlight: true },
    { id: 'mcp', label: 'AI client', sub: 'MCP · scoped token', col: 1, row: 2 },
    { id: 'mobile', label: 'Android app', sub: 'Flutter · FLAG_SECURE', col: 1, row: 3 },
    { id: 'caddy', label: 'Caddy', sub: 'auto HTTPS', col: 2, row: 1, rowSpan: 3 },
    { id: 'api', label: 'ASP.NET Core 10', sub: 'multi-tenant API · SignalR', col: 3, row: 1, rowSpan: 3 },
    { id: 'pg', label: 'PostgreSQL', sub: 'tenant-scoped data', col: 4, row: 2 },
    { id: 's3', label: 'S3', sub: 'pgBackRest WAL archive', col: 5, row: 2 },
  ],
  edges: [
    { gap: 1, row: 1, label: 'HTTPS', dir: 'both' },
    { gap: 1, row: 2, label: 'MCP', dir: 'right' },
    { gap: 1, row: 3, label: 'ticket', dir: 'right' },
    { gap: 2, row: 1, label: '/api', dir: 'right' },
    { gap: 2, row: 2, label: '/mcp', dir: 'right' },
    { gap: 2, row: 3, label: '/mobile', dir: 'right' },
    { gap: 3, row: 2, label: 'EF Core', dir: 'right' },
    { gap: 4, row: 2, label: 'WAL', dir: 'right' },
  ],
}

const platfit: ArchDiagram = {
  columns: 4,
  rows: 4,
  nodes: [
    { id: 'app', label: 'Mobile app', sub: 'Flutter · coach & trainee', col: 1, row: 1, rowSpan: 2, highlight: true },
    { id: 'admin', label: 'Admin panel', sub: 'Angular 22', col: 1, row: 3, rowSpan: 2 },
    { id: 'nginx', label: 'Nginx', sub: 'reverse proxy · TLS', col: 2, row: 1, rowSpan: 4 },
    { id: 'api', label: 'ASP.NET Core API', sub: 'modules · SignalR · Hangfire jobs', col: 3, row: 1, rowSpan: 4 },
    { id: 'pg', label: 'PostgreSQL', sub: 'source of truth', col: 4, row: 1 },
    { id: 'redis', label: 'Redis', sub: 'cache', col: 4, row: 2 },
    { id: 's3', label: 'Amazon S3', sub: 'files & media', col: 4, row: 3 },
    { id: 'fcm', label: 'Firebase FCM', sub: 'push notifications', col: 4, row: 4 },
  ],
  edges: [
    { gap: 1, row: 1, label: 'HTTPS', dir: 'right' },
    { gap: 1, row: 2, label: 'chat', dir: 'both' },
    { gap: 1, row: 3, label: 'HTTPS', dir: 'right' },
    { gap: 2, row: 1, label: '/api', dir: 'right' },
    { gap: 2, row: 2, label: '/hubs', dir: 'both' },
    { gap: 3, row: 1, label: 'EF Core', dir: 'right' },
    { gap: 3, row: 2, label: 'cache', dir: 'both' },
    { gap: 3, row: 3, label: 'files', dir: 'right' },
    { gap: 3, row: 4, label: 'push', dir: 'right' },
  ],
}

const reboot: ArchDiagram = {
  columns: 4,
  rows: 3,
  nodes: [
    { id: 'game', label: 'Game client', sub: 'React Three Fiber · local simulation', col: 1, row: 1, rowSpan: 3, highlight: true },
    { id: 'api', label: 'FastAPI', sub: 'session · router · hint ladder', col: 2, row: 1, rowSpan: 3 },
    { id: 'agent', label: 'LangGraph agent', sub: 'Guide · Tutor · Debugger', col: 3, row: 1, rowSpan: 3 },
    { id: 'llm', label: 'Cloud LLMs', sub: 'model + fallbacks', col: 4, row: 1 },
    { id: 'guard', label: 'ReplyGuard', sub: 'answer-leak checks', col: 4, row: 2 },
    { id: 'memory', label: 'Player memory', sub: 'SQLite · Cloudflare D1', col: 4, row: 3 },
  ],
  edges: [
    { gap: 1, row: 1, label: 'question', dir: 'right' },
    { gap: 1, row: 2, label: 'tools', dir: 'both' },
    { gap: 1, row: 3, label: 'reply', dir: 'left' },
    { gap: 2, row: 2, label: 'turn', dir: 'both' },
    { gap: 3, row: 1, label: 'LiteLLM', dir: 'both' },
    { gap: 3, row: 2, label: 'review', dir: 'both' },
    { gap: 3, row: 3, label: 'history', dir: 'both' },
  ],
}

const hubTutor: ArchDiagram = {
  columns: 5,
  rows: 2,
  nodes: [
    { id: 'facts', label: 'Mission facts', sub: 'traced to game code', col: 1, row: 1 },
    { id: 'base', label: 'Qwen2.5-1.5B', sub: 'base model · 4-bit', col: 1, row: 2 },
    { id: 'data', label: 'Dataset builder', sub: '600 train · 100 validation', col: 2, row: 1 },
    { id: 'train', label: 'QLoRA training', sub: 'RTX 2060 · 14.4 min', col: 3, row: 1, rowSpan: 2, highlight: true },
    { id: 'eval', label: 'Blind A/B test', sub: '150 new questions', col: 4, row: 1 },
    { id: 'gguf', label: 'GGUF Q4_K_M', sub: 'about 1 GB', col: 4, row: 2 },
    { id: 'hf', label: 'Hugging Face', sub: 'model card · adapter', col: 5, row: 1 },
    { id: 'cpu', label: 'llama.cpp', sub: 'CPU · 1.6 s median', col: 5, row: 2 },
  ],
  edges: [
    { gap: 1, row: 1, label: 'facts', dir: 'right' },
    { gap: 2, row: 1, label: 'chat rows', dir: 'right' },
    { gap: 2, row: 2, label: 'weights', dir: 'right' },
    { gap: 3, row: 1, label: 'evaluate', dir: 'right' },
    { gap: 3, row: 2, label: 'merge', dir: 'right' },
    { gap: 4, row: 1, label: 'publish', dir: 'right' },
    { gap: 4, row: 2, label: 'run', dir: 'right' },
  ],
}

const eventhub: ArchDiagram = {
  columns: 3,
  rows: 3,
  nodes: [
    { id: 'attendee', label: 'Attendee', sub: 'browse · book tickets', col: 1, row: 1, highlight: true },
    { id: 'organizer', label: 'Organizer', sub: 'events · check-in', col: 1, row: 2 },
    { id: 'admin', label: 'Admin', sub: 'governance', col: 1, row: 3 },
    { id: 'api', label: 'ASP.NET Core', sub: 'REST API · role policies', col: 2, row: 1, rowSpan: 3 },
    { id: 'qr', label: 'QR engine', sub: 'verified tickets', col: 3, row: 1 },
    { id: 'db', label: 'SQL Server', sub: 'events · bookings', col: 3, row: 2 },
    { id: 'scanner', label: 'QR scanner', sub: 'on-site check-in', col: 3, row: 3 },
  ],
  edges: [
    { gap: 1, row: 1, label: 'JWT', dir: 'right' },
    { gap: 1, row: 2, label: 'JWT', dir: 'right' },
    { gap: 1, row: 3, label: 'JWT', dir: 'right' },
    { gap: 2, row: 1, label: 'issue', dir: 'right' },
    { gap: 2, row: 2, label: 'EF Core', dir: 'right' },
    { gap: 2, row: 3, label: 'verify', dir: 'left' },
  ],
}

const cinemaverse: ArchDiagram = {
  columns: 3,
  rows: 3,
  nodes: [
    { id: 'web', label: 'Angular 21', sub: 'seat map · checkout', col: 1, row: 2, highlight: true },
    { id: 'api', label: 'ASP.NET Core 9', sub: 'bookings · showtimes · admin', col: 2, row: 1, rowSpan: 3 },
    { id: 'stripe', label: 'Stripe', sub: 'payments · webhooks', col: 3, row: 1 },
    { id: 'db', label: 'SQL Server', sub: 'seats · showtimes', col: 3, row: 2 },
    { id: 'jobs', label: 'Hangfire', sub: 'expiry · reminders', col: 3, row: 3 },
  ],
  edges: [
    { gap: 1, row: 2, label: 'REST', dir: 'both' },
    { gap: 2, row: 1, label: 'checkout', dir: 'both' },
    { gap: 2, row: 2, label: 'EF Core', dir: 'right' },
    { gap: 2, row: 3, label: 'enqueue', dir: 'right' },
  ],
}

const taskmint: ArchDiagram = {
  columns: 3,
  rows: 3,
  groups: [{ label: 'Docker', col: 2, colEnd: 3, row: 1, rowSpan: 3 }],
  nodes: [
    { id: 'app', label: 'Mini App', sub: 'React 19 · Telegram SDK', col: 1, row: 1, highlight: true },
    { id: 'bot', label: 'Admin bot', sub: 'GrammY', col: 1, row: 3 },
    { id: 'api', label: 'Express API', sub: 'Node.js · Prisma', col: 2, row: 1, rowSpan: 3 },
    { id: 'pg', label: 'PostgreSQL', sub: 'tasks · referrals · withdrawals', col: 3, row: 1 },
    { id: 'redis', label: 'Redis', sub: 'cached balances', col: 3, row: 3 },
  ],
  edges: [
    { gap: 1, row: 1, label: 'initData', dir: 'right' },
    { gap: 1, row: 3, label: 'commands', dir: 'right' },
    { gap: 2, row: 1, label: 'Prisma', dir: 'right' },
    { gap: 2, row: 3, label: 'cache', dir: 'both' },
  ],
}

const dvld: ArchDiagram = {
  columns: 4,
  rows: 1,
  groups: [{ label: 'WinForms app · .NET Framework', col: 1, colEnd: 3, row: 1 }],
  nodes: [
    { id: 'ui', label: 'UI layer', sub: 'WinForms · Guna UI2', col: 1, row: 1, highlight: true },
    { id: 'bll', label: 'Business layer', sub: 'license workflows · rules', col: 2, row: 1 },
    { id: 'dal', label: 'Data access', sub: 'ADO.NET', col: 3, row: 1 },
    { id: 'db', label: 'SQL Server', sub: 'applications · licenses', col: 4, row: 1 },
  ],
  edges: [
    { gap: 1, row: 1, label: 'calls', dir: 'right' },
    { gap: 2, row: 1, label: 'objects', dir: 'both' },
    { gap: 3, row: 1, label: 'SQL', dir: 'right' },
  ],
}

const bloodBank: ArchDiagram = {
  columns: 4,
  rows: 1,
  groups: [{ label: 'WinForms app · .NET Framework', col: 1, colEnd: 3, row: 1 }],
  nodes: [
    { id: 'ui', label: 'UI layer', sub: 'dashboards · charts', col: 1, row: 1, highlight: true },
    { id: 'bll', label: 'Business layer', sub: 'compatibility · expiry · RBAC', col: 2, row: 1 },
    { id: 'dal', label: 'Data access', sub: 'repositories', col: 3, row: 1 },
    { id: 'db', label: 'SQL Server', sub: 'donors · units · transfusions', col: 4, row: 1 },
  ],
  edges: [
    { gap: 1, row: 1, label: 'calls', dir: 'right' },
    { gap: 2, row: 1, label: 'objects', dir: 'both' },
    { gap: 3, row: 1, label: 'SQL', dir: 'right' },
  ],
}

const howToTrainYourAI: ArchDiagram = {
  columns: 3,
  rows: 3,
  groups: [{ label: 'Unity 6', col: 1, colEnd: 3, row: 1, rowSpan: 3 }],
  nodes: [
    { id: 'games', label: 'Mini-games', sub: 'training challenges', col: 1, row: 1, highlight: true },
    { id: 'player', label: 'Player / robot', sub: 'perspective state machine', col: 1, row: 3 },
    { id: 'events', label: 'Event channels', sub: 'ScriptableObjects', col: 2, row: 1, rowSpan: 3 },
    { id: 'stats', label: 'Robot stats', sub: 'game state', col: 3, row: 1 },
    { id: 'camera', label: 'Cinemachine', sub: 'camera blending', col: 3, row: 2 },
    { id: 'nav', label: 'A* pathfinding', sub: 'deadlock detection', col: 3, row: 3 },
  ],
  edges: [
    { gap: 1, row: 1, label: 'raise', dir: 'right' },
    { gap: 1, row: 3, label: 'switch', dir: 'both' },
    { gap: 2, row: 1, label: 'stats', dir: 'right' },
    { gap: 2, row: 2, label: 'blend', dir: 'right' },
    { gap: 2, row: 3, label: 'move', dir: 'right' },
  ],
}

const keywordGuard: ArchDiagram = {
  columns: 4,
  rows: 2,
  groups: [{ label: 'Docker', col: 2, colEnd: 4, row: 1, rowSpan: 2 }],
  nodes: [
    { id: 'group', label: 'Telegram group', sub: 'incoming messages', col: 1, row: 1, rowSpan: 2, highlight: true },
    { id: 'handler', label: 'Pyrogram', sub: 'async handlers', col: 2, row: 1, rowSpan: 2 },
    { id: 'norm', label: 'Normalizer', sub: 'diacritics · symbols · letters', col: 3, row: 1 },
    { id: 'rules', label: 'Rule engine', sub: 'mute · ban · delete', col: 3, row: 2 },
    { id: 'fuzz', label: 'RapidFuzz', sub: 'similarity vs rules', col: 4, row: 1, rowSpan: 2 },
  ],
  edges: [
    { gap: 1, row: 1, label: 'message', dir: 'right' },
    { gap: 1, row: 2, label: 'enforce', dir: 'left' },
    { gap: 2, row: 1, label: 'text', dir: 'right' },
    { gap: 2, row: 2, label: 'action', dir: 'left' },
    { gap: 3, row: 1, label: 'clean', dir: 'right' },
    { gap: 3, row: 2, label: 'score', dir: 'left' },
  ],
}

const studyTracker: ArchDiagram = {
  columns: 3,
  rows: 3,
  nodes: [
    { id: 'browser', label: 'Browser', sub: 'Razor views · Tailwind', col: 1, row: 2, highlight: true },
    { id: 'mvc', label: 'ASP.NET Core MVC 8', sub: 'controllers · Identity', col: 2, row: 1, rowSpan: 3 },
    { id: 'stats', label: 'Streaks & boards', sub: 'daily · weekly · monthly', col: 3, row: 1 },
    { id: 'db', label: 'SQL Server', sub: 'sessions · goals', col: 3, row: 2 },
    { id: 'img', label: 'ImageSharp', sub: 'avatar cropping', col: 3, row: 3 },
  ],
  edges: [
    { gap: 1, row: 2, label: 'HTTPS', dir: 'both' },
    { gap: 2, row: 1, label: 'aggregate', dir: 'right' },
    { gap: 2, row: 2, label: 'EF Core', dir: 'right' },
    { gap: 2, row: 3, label: 'upload', dir: 'right' },
  ],
}

const kauMedreg: ArchDiagram = {
  columns: 4,
  rows: 3,
  nodes: [
    { id: 'student', label: 'Student', sub: 'Telegram chat', col: 1, row: 2, highlight: true },
    { id: 'fsm', label: 'Conversation FSM', sub: 'python-telegram-bot', col: 2, row: 1, rowSpan: 3 },
    { id: 'validate', label: 'Validators', sub: 'email domain · student ID', col: 3, row: 1 },
    { id: 'store', label: 'Local store', sub: 'student profiles', col: 3, row: 2 },
    { id: 'admins', label: 'Admins', sub: 'Telegram alerts', col: 3, row: 3 },
    { id: 'sheets', label: 'Google Sheets', sub: 'gspread · background sync', col: 4, row: 2 },
  ],
  edges: [
    { gap: 1, row: 2, label: 'steps', dir: 'both' },
    { gap: 2, row: 1, label: 'validate', dir: 'right' },
    { gap: 2, row: 2, label: 'save', dir: 'right' },
    { gap: 2, row: 3, label: 'notify', dir: 'right' },
    { gap: 3, row: 2, label: 'sync', dir: 'right' },
  ],
}

const uniconnect: ArchDiagram = {
  columns: 3,
  rows: 3,
  nodes: [
    { id: 'browser', label: 'Browser', sub: 'Arabic / English UI', col: 1, row: 2, highlight: true },
    { id: 'next', label: 'Next.js 14', sub: 'Server Actions · API routes', col: 2, row: 1, rowSpan: 3 },
    { id: 'mongo', label: 'MongoDB', sub: 'Mongoose · skill index', col: 3, row: 1 },
    { id: 'resend', label: 'Resend', sub: 'email OTP', col: 3, row: 3 },
  ],
  edges: [
    { gap: 1, row: 2, label: 'actions', dir: 'both' },
    { gap: 2, row: 1, label: 'query', dir: 'right' },
    { gap: 2, row: 3, label: 'send OTP', dir: 'right' },
  ],
}

const diagrams: Record<string, ArchDiagram> = {
  balegh,
  nabra,
  taqyeem,
  platfit,
  reboot,
  'reboot-hub-tutor': hubTutor,
  eventhub,
  cinemaverse,
  taskmint,
  dvld,
  'blood-bank': bloodBank,
  'how-to-train-your-ai': howToTrainYourAI,
  'keyword-guard': keywordGuard,
  'study-tracker': studyTracker,
  'kau-medreg': kauMedreg,
  uniconnect,
}

export function getArchitectureDiagram(projectId: string): ArchDiagram | undefined {
  return diagrams[projectId]
}
