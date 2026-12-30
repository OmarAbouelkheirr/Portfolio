import { about, career, expertise, profile, type Category } from '../data/portfolioData.ts'
import { coursesCatalog, type CourseItem } from '../data/coursesCatalog.ts'
import { certificatesCatalog, type CertificateCategory, type CertificateItem } from '../data/certificatesData.ts'
import type { PortfolioProject } from '../data/projectCatalog.ts'
import type { ProjectScreenshot } from '../data/projectImages.ts'
import type { Language } from './LanguageContext.tsx'

export const uiCopy = {
  en: {
    navProjects: 'Projects',
    navCourses: 'Courses',
    navCertificates: 'Certificates',
    navExpertise: 'Expertise',
    navJourney: 'Journey',
    navAbout: 'About',
    navAwards: 'Awards',
    navOverview: 'Overview',
    navSolution: 'Solution',
    navFeatures: 'Features',
    navArchitecture: 'Architecture',
    siteNavigation: 'Site navigation',
    menu: 'Menu',
    resume: 'Resume',
    heroHeading: 'Building software for',
    heroAccent: ' SaaS & business systems.',
    viewProjects: 'View projects',
    downloadResume: 'Download resume',
    theWork: 'The work',
    projectsTitle: 'Projects',
    projectsDeck: 'One featured system, then the collection, filterable by category.',
    awardsTitle: 'Awards & Recognition',
    marsAwardEvent: 'NASA Space Apps Challenge 2026 · Cairo',
    marsAwardResult: 'Cairo Local Winner · Global Nominees',
    marsAwardSummary: 'A 3D browser game where kids restore a Martian outpost by balancing power, water, oxygen, food, and radiation safety.',
    marsAwardPlay: 'Play on desktop',
    rebootAwardEvent: 'AI Summit 2026 Hackathon',
    rebootAwardResult: 'Top 10 of 188 teams',
    rebootAwardSummary: 'A 3D city-builder that teaches programming, with an AI tutor that guides players without giving away the answer.',
    coursesKicker: 'TECHNICAL EDUCATION',
    coursesTitle: 'Courses & Content Creation',
    coursesDeck: 'Creating structured technical courses and tutorials in Deep Learning, Big Data, Assembly, and Python Automation.',
    watchCourse: 'Watch Series',
    channelButton: 'Visit YouTube Channel',
    certsKicker: 'VERIFIED CREDENTIALS',
    certsTitle: 'Licenses & Certifications',
    certsDeck: '28+ verified certifications spanning Algorithms, Data Structures, OOP, C#/.NET, T-SQL, Web Development, and System Security.',
    showAllCerts: 'Show All 28 Certifications',
    showFeaturedCerts: 'Show Featured Certifications',
    viewCoursePage: 'Course Page',
    viewCredential: 'Credential ID',
    viewLinkedInCerts: 'View All Credentials on LinkedIn',
    credentialIssuer: 'Issued by',
    issuedDateLabel: 'Issued',
    featured: 'Featured',
    live: 'Live',
    openCaseStudy: 'Open case study',
    capabilities: 'Capabilities',
    expertiseTitle: 'Engineering expertise',
    theRecord: 'The record',
    journeyTitle: 'Career journey',
    contact: 'Contact',
    footerTitle: 'Build dependable systems.',
    footerDeck: 'Open to software engineering roles and SaaS / business-system engagements.',
    projectNotFound: 'Project not found',
    backToProjects: 'Back to projects',
    openLiveDemo: 'Open live demo',
    getOnGooglePlay: 'Get it on Google Play',
    viewOnHuggingFace: 'View on Hugging Face',
    watchDemoVideo: 'Watch demo video',
    downloadApk: 'Download Android APK',
    viewSource: 'View source',
    noLinks: 'No public demo or repository — screenshots only.',
    overviewKicker: '01 · Overview',
    overviewTitle: 'Overview',
    problemKicker: '02 · Context',
    problemTitle: 'Problem',
    solutionKicker: '03 · Approach',
    solutionTitle: 'Solution',
    roleKicker: '04 · Role',
    roleTitle: 'Role',
    stackKicker: '05 · Stack',
    stackTitle: 'Technology',
    featuresKicker: '06 · Product',
    featuresTitle: 'Features',
    architectureLabel: 'Architecture',
    architectureTitle: 'Architecture',
    architectureSub: 'How the pieces connect.',
    challengesLabel: 'Challenges',
    challengesTitle: 'Challenges',
    artifactsLabel: 'Artifacts',
    screenshotsTitle: 'Screenshots',
    backToAllProjects: 'Back to all projects',
    all: 'All',
    viewImage: 'View image',
    openInGallery: 'Open in gallery',
    closeGallery: 'Close gallery',
    previousImage: 'Previous image',
    nextImage: 'Next image',
    galleryThumbnails: 'Gallery thumbnails',
    imageGallery: 'image gallery',
    switchLanguage: 'Switch to Arabic',
    telegram: 'Telegram',
    whatsapp: 'WhatsApp',
    linkedin: 'LinkedIn',
    youtube: 'YouTube',
    github: 'GitHub',
  },
  ar: {
    navProjects: 'المشاريع',
    navCourses: 'الدورات',
    navCertificates: 'الشهادات',
    navExpertise: 'الخبرات',
    navJourney: 'المسيرة',
    navAbout: 'نبذة عني',
    navAwards: 'الجوائز',
    navOverview: 'نظرة عامة',
    navSolution: 'الحل',
    navFeatures: 'المزايا',
    navArchitecture: 'المعمارية',
    siteNavigation: 'التنقل في الموقع',
    menu: 'القائمة',
    resume: 'السيرة الذاتية',
    heroHeading: 'أبني برمجيات لـ',
    heroAccent: ' منتجات SaaS وأنظمة الأعمال.',
    viewProjects: 'عرض المشاريع',
    downloadResume: 'تحميل السيرة الذاتية',
    theWork: 'أعمالي',
    projectsTitle: 'المشاريع',
    projectsDeck: 'مشروع مميز في البداية، ثم بقية الأعمال مع إمكانية التصفية حسب النوع.',
    awardsTitle: 'الإنجازات',
    marsAwardEvent: 'تحدي ناسا لتطبيقات الفضاء 2026 · القاهرة',
    marsAwardResult: 'فوز محلي في القاهرة · ترشيح للتحكيم العالمي',
    marsAwardSummary: 'لعبة تعليمية ثلاثية الأبعاد يدير فيها الأطفال محطة على المريخ ويوازنون بين الطاقة والمياه والأكسجين والغذاء والحماية من الإشعاع.',
    marsAwardPlay: 'العب على الكمبيوتر',
    rebootAwardEvent: 'هاكاثون AI Summit 2026',
    rebootAwardResult: 'ضمن أفضل 10 فرق من أصل 188 فريقا',
    rebootAwardSummary: 'لعبة بناء مدن ثلاثية الأبعاد تعلم البرمجة، مع معلم ذكي يوجه اللاعب دون أن يعطيه الحل.',
    coursesKicker: 'إثراء المحتوى التقني',
    coursesTitle: 'الدورات والمحتوى التعليمي',
    coursesDeck: 'سلاسل ودورات تعليمية متخصصة في الذكاء الاصطناعي، البيانات الضخمة، لغة التجميع، وأتمتة البرمجة.',
    watchCourse: 'شاهد السلسلة',
    channelButton: 'زيارة القناة على يوتيوب',
    certsKicker: 'الشهادات والاعتمادات',
    certsTitle: 'الشهادات وتطوير المهارات',
    certsDeck: 'أكثر من 28 شهادة معتمدة في الخوارزميات، هياكل البيانات، C#/.NET، قواعد البيانات SQL، وتطوير الويب والأمن البرمجي.',
    showAllCerts: 'عرض جميع الشهادات الـ 28',
    showFeaturedCerts: 'عرض الشهادات البارزة فقط',
    viewCoursePage: 'صفحة الكورس',
    viewCredential: 'معرف الشهادة',
    viewLinkedInCerts: 'عرض جميع الاعتمادات على LinkedIn',
    credentialIssuer: 'الجهة المانحة',
    issuedDateLabel: 'تاريخ الإصدار',
    featured: 'مميز',
    live: 'يعمل الآن',
    openCaseStudy: 'عرض تفاصيل المشروع',
    capabilities: 'القدرات',
    expertiseTitle: 'الخبرات الهندسية',
    theRecord: 'المسيرة',
    journeyTitle: 'رحلتي المهنية',
    contact: 'تواصل',
    footerTitle: 'لنبن أنظمة يمكن الاعتماد عليها.',
    footerDeck: 'متاح لفرص هندسة البرمجيات والعمل على منتجات SaaS وأنظمة الأعمال.',
    projectNotFound: 'المشروع غير موجود',
    backToProjects: 'العودة إلى المشاريع',
    openLiveDemo: 'فتح النسخة الحية',
    getOnGooglePlay: 'حمّل التطبيق من Google Play',
    viewOnHuggingFace: 'عرض النموذج على Hugging Face',
    watchDemoVideo: 'مشاهدة فيديو العرض',
    downloadApk: 'تحميل تطبيق أندرويد (APK)',
    viewSource: 'عرض الكود المصدري',
    noLinks: 'لا توجد نسخة عامة أو مستودع متاح — لقطات الشاشة فقط.',
    overviewKicker: '01 · نظرة عامة',
    overviewTitle: 'نظرة عامة',
    problemKicker: '02 · السياق',
    problemTitle: 'المشكلة',
    solutionKicker: '03 · المنهج',
    solutionTitle: 'الحل',
    roleKicker: '04 · دوري',
    roleTitle: 'دوري',
    stackKicker: '05 · التقنيات',
    stackTitle: 'التقنيات المستخدمة',
    featuresKicker: '06 · المنتج',
    featuresTitle: 'المزايا',
    architectureLabel: 'المعمارية',
    architectureTitle: 'المعمارية',
    architectureSub: 'كيف تترابط مكونات النظام.',
    challengesLabel: 'التحديات',
    challengesTitle: 'التحديات',
    artifactsLabel: 'لقطات المشروع',
    screenshotsTitle: 'لقطات الشاشة',
    backToAllProjects: 'العودة إلى كل المشاريع',
    all: 'الكل',
    viewImage: 'عرض الصورة',
    openInGallery: 'فتح في المعرض',
    closeGallery: 'إغلاق المعرض',
    previousImage: 'الصورة السابقة',
    nextImage: 'الصورة التالية',
    galleryThumbnails: 'صور المعرض المصغرة',
    imageGallery: 'معرض الصور',
    switchLanguage: 'التبديل إلى الإنجليزية',
    telegram: 'تيليجرام',
    whatsapp: 'واتساب',
    linkedin: 'لينكد إن',
    youtube: 'يوتيوب',
    github: 'جيت هاب',
  },
} as const

const categoryArabic: Record<Category, string> = {
  'Web & SaaS': 'الويب و SaaS',
  'AI & ML': 'الذكاء الاصطناعي',
  'Desktop Systems': 'أنظمة سطح المكتب',
  'Telegram Mini Apps': 'تطبيقات تيليجرام المصغرة',
  'Telegram Bots': 'بوتات تيليجرام',
  Games: 'الألعاب',
}

export function getCategoryLabel(category: Category, language: Language) {
  return language === 'ar' ? categoryArabic[category] : category
}

export function getFilterLabel(filter: 'All' | Category, language: Language) {
  if (filter === 'All') return uiCopy[language].all
  return getCategoryLabel(filter, language)
}

export function getLocalizedProfile(language: Language) {
  if (language === 'en') return profile
  return {
    ...profile,
    name: 'عمر أبو الخير',
    role: 'مهندس برمجيات',
    tagline: 'باك إند · SaaS · أنظمة أعمال',
    location: 'عن بُعد · حول العالم',
  }
}

export function getLocalizedAbout(language: Language) {
  if (language === 'en') return about
  return {
    heading: 'نبذة عني',
    body: 'مهندس برمجيات أركز على هندسة الباك إند، ومنتجات SaaS، وأنظمة الأعمال. أبني المنتجات كاملة من البداية للنهاية — واجهات API، وقواعد البيانات، والمعماريات متعددة المستأجرين، وأنظمة سطح المكتب، وتطبيقات تيليجرام — وأشارك ما أتعلمه أثناء الرحلة.',
  }
}

export function getLocalizedExpertise(language: Language) {
  if (language === 'en') return expertise
  return [
    { title: 'هندسة الباك إند', detail: 'واجهات API، وخدمات، وقواعد بيانات، وتصميم أنظمة تتحمل العمل الحقيقي في بيئة الإنتاج.' },
    { title: 'منتجات SaaS', detail: 'معمارية متعددة المستأجرين، واشتراكات، ومنطق فوترة، وتدفقات منتج متكاملة.' },
    { title: 'أنظمة الأعمال', detail: 'مخزون، وأتمتة، وأدوات إدارة، وبرمجيات سطح مكتب تدعم العمليات الفعلية.' },
    { title: 'منتجات متكاملة', detail: 'من تصميم قاعدة البيانات حتى الواجهة المنشورة: تطبيقات ويب، وتطبيقات تيليجرام المصغرة، وتطبيقات موبايل.' },
  ]
}

export function getLocalizedCareer(language: Language) {
  if (language === 'en') return career
  return [
    { year: '2021', title: 'بدأت تطوير البرمجيات', detail: 'أول برامج، وأول commits، وبداية بناء الأساس الهندسي.' },
    { year: '2021', title: 'تطوير بوتات تيليجرام', detail: 'أول مشاريع الأتمتة والخدمات المحادثية.' },
    { year: '2022', title: 'بدأت قناة تقنية على يوتيوب', detail: 'مشاركة وشرح هندسة البرمجيات من خلال الفيديو.' },
    { year: '2022', title: 'دراسة علوم الحاسب في الجامعة', detail: 'بناء أساس أكاديمي في الخوارزميات والأنظمة.' },
    { year: '2023', title: 'تخصصت أكثر في هندسة الباك إند', detail: 'تركيز أعمق على الخدمات، وقواعد البيانات، والمعمارية.' },
    { year: '2024', title: 'بنيت منتجات SaaS وأنظمة أعمال', detail: 'أنظمة بمستوى منتج حقيقي تم تصميمها وبناؤها من البداية للنهاية.' },
    { year: '2025', title: 'تقديم محتوى تقني وتعليمي', detail: 'محتوى جامعي وتعليم عام بالتوازي مع بناء المشاريع.' },
    { year: 'الآن', title: 'أبني وأطلق منتجات', detail: 'أنظمة ومشاريع حالية، والخطوة التالية التي أعمل عليها.' },
  ]
}

interface ProjectTranslation {
  title?: string
  summary: string
  detail: {
    overview: string
    problem: string
    solution: string
    role: string
    architecture: string[]
    challenges: string[]
    features?: string[]
  }
}

const projectArabic: Record<string, ProjectTranslation> = {
  'reboot-hub-tutor': {
    title: 'نموذج HUB لريبوت',
    summary:
      'نموذج معلم صغير للعبة ريبوت، مدرب من Qwen2.5-1.5B بتقنية QLoRA. يعمل على المعالج دون إنترنت، ورفع الردود الجيدة من 32% إلى 68% في اختبار أعمى.',
    detail: {
      overview:
        'نموذج تجريبي بالإنجليزية لـ HUB، المعلم الذكي في لعبة البرمجة ريبوت. يجيب عن الأسئلة السهلة المتكررة: الخطوة التالية، ومعلومات المهمات، والمساعدة الأولى في الدروس. منشور على Hugging Face كملف GGUF وLoRA adapter، ولم يربط باللعبة بعد.',
      problem:
        'كثير من أسئلة اللاعبين بسيطة، لكن كل سؤال يكلف استدعاء سحابيا. النموذج الأساسي الصغير أرخص، لكنه يختلق معلومات عن اللعبة.',
      solution:
        'تدريب نموذج 1.5B على الإجابة فقط من معلومات المهمة الموجودة في الرسالة، والاعتراف عند نقص المعلومة، وترك شرح المفاهيم وتصحيح الكود للمعلم السحابي.',
      role:
        'مهندس تعلم آلة: بنيت البيانات وراجعتها، ودربت النموذج، ونفذت التقييم الأعمى وتحليل الأخطاء، وقارنته بالمعلم السحابي، ثم نشرته.',
      features: [
        'ثلاثة أوضاع: الخطوة التالية، وتوضيح الدرس، وشرح المفهوم',
        'متوسط زمن الرد 1.6 ثانية (الوسيط) على معالج كمبيوتر مكتبي، دون كارت شاشة أو إنترنت',
        'ملف بحجم 1 جيجابايت تقريبا يعمل على llama.cpp أو LM Studio أو Ollama',
        'يعترف بنقص المعلومة في 39 من 50 سؤالا لا إجابة لها، مقابل سؤال واحد للنموذج الأساسي',
        'صفحة للنموذج توضح صيغة الرسائل والنتائج وحدود الاستخدام',
      ],
      architecture: [
        'بيانات من 600 مثال تدريب و100 مثال تحقق على 50 مجموعة مهمات ومفاهيم، مع ربط المعلومات بكود اللعبة',
        'فحص يرفض أي رد فيه رقم غير موجود في معلومات المهمة',
        'تدريب QLoRA لمدة 14.4 دقيقة على RTX 2060 بذاكرة 6 جيجابايت، مع اختيار أفضل نسخة حسب خطأ التحقق',
        'دمج الـ adapter وضغط النموذج إلى GGUF Q4_K_M للعمل على المعالج عبر llama.cpp',
        'تقييم أعمى على 150 سؤالا جديدا بواسطة نموذج لغوي، مع اتفاق مقيم ثان في 84 من 90 ردا',
      ],
      challenges: [
        'النسخة الأولى تعلمت الأسلوب لكنها اختلقت معلومات في المهمات الجديدة، لذلك تضع النسخة الثانية المعلومات في الرسالة',
        'لم يتحسن شرح المفاهيم (من 18 إلى 17 من 36)، لذلك بقي مع المعلم السحابي',
        'كان 27 سؤالا قريبا من أسئلة التدريب، وعلى الأسئلة الـ 123 الأخرى ارتفعت الردود الجيدة من 32% إلى 63%',
        'بعض الردود الصحيحة تنتهي بخطوة إضافية مختلقة، لذلك تحتاج إلى فحص قبل عرضها على اللاعب',
      ],
    },
  },
  reboot: {
    title: 'ريبوت',
    summary:
      'لعبة بناء مدن ثلاثية الأبعاد تعلم البرمجة، مع معلم ذكي يوجه اللاعب دون أن يعطيه الحل. ضمن أفضل 10 فرق من أصل 188 في هاكاثون AI Summit 2026.',
    detail: {
      overview:
        'ريبوت لعبة متصفح بنيت لهاكاثون AI Summit 2026، ووصلت ضمن أفضل 10 فرق من أصل 188 فريقا. يعيد اللاعب الحياة إلى مدينة مظلمة ببرمجة عرباتها ومبانيها وسكانها عبر تسعة فصول. يبدأ بالكروت ثم البلوكات حتى يصل إلى كتابة الكود، ويساعده HUB، المعلم الذكي داخل اللعبة، عندما يتعثر.',
      problem:
        'يحتاج المبتدئ إلى المساعدة لحظة تعثره، لكن المساعد الذكي الذي يعطيه الحل جاهزا يحرمه من التعلم.',
      solution:
        'لعبة ثلاثية الأبعاد بمحررات تناسب مستويات مختلفة، مع معلم ذكي يقرأ حالة اللعبة، ويزيد المساعدة خطوة بخطوة، وتفحص ردوده الحساسة حتى لا تكشف الحل.',
      role:
        'مهندس ذكاء اصطناعي وألعاب ضمن فريق: بنيت سيرفر المعلم HUB وربطه باللعبة، وصوت HUB، والنموذج المدرب الخاص به، ومحررات البلوكات والكود المتكيفة. وقاد أحد أعضاء الفريق العمل على المدينة ثلاثية الأبعاد والبرمجة بالعربية وقسم رحلتي.',
      features: [
        'تسعة فصول من التسلسل والتكرار إلى الدوال والقوائم ومعالجة الأخطاء، مع وضع لعب حر',
        'محررات كروت وبلوكات وكود موجه ونصي، تقترح حسب الخبرة وتتكيف مع الأداء',
        'لغة REBOOT Script بالإنجليزية أو العامية المصرية، مع محرر كود من اليمين لليسار',
        'معلم HUB يقرأ البرنامج والأخطاء وسجل التنفيذ، بالكتابة أو الصوت',
        'تشغيل خطوة بخطوة مع تمييز السطر الحالي وسجل للتنفيذ',
        'رحلتي: عرض للقراءة فقط للمدينة المحفوظة مع التقدم وملخص لولي الأمر',
      ],
      architecture: [
        'عميل لعبة بـ React Three Fiber يشغل المحاكاة وبرامج اللاعب محليا، فتعمل الحملة دون سيرفر الذكاء الاصطناعي',
        'سيرفر FastAPI متصل عبر WebSocket، مع LangGraph لتنسيق استدعاءات النموذج والأدوات ومراجعة الردود',
        'موجه دلالي يختار بين أوضاع Guide وTutor وDebugger، ولكل وضع أدواته',
        'عقد مشترك من 12 أداة لقراءة حالة اللعبة والإشارة إلى عناصر الواجهة',
        'ذاكرة اللاعب في SQLite محليا وD1 على Cloudflare، مع استضافة اللعبة والسيرفر على Workers',
        'نموذج تجريبي منفصل: Qwen2.5-1.5B مدرب بـ QLoRA ويعمل على المعالج عبر llama.cpp، ولم يربط باللعبة بعد',
      ],
      challenges: [
        'مساعدة اللاعب المتعثر دون كشف الحل، من خلال سلم تلميحات وفحص للردود',
        'تقليل استهلاك التوكنز في كل رسالة مع بقاء HUB على علم بحالة اللعبة',
        'منع نموذج صغير من اختلاق المعلومات: ارتفعت الردود الجيدة من 32% إلى 68% على 150 سؤالا جديدا في اختبار أعمى أمام النموذج الأساسي',
        'قبول برامج صحيحة مختلفة للمهمة نفسها بدلا من حل واحد ثابت',
      ],
    },
  },
  platfit: {
    title: 'بلات فيت',
    summary:
      'منصة تدريب رياضي تربط المدربين بالمتدربين من خلال خطط التمرين والتغذية والاشتراكات والمحادثات ومتابعة التقدم. منشورة على Google Play.',
    detail: {
      overview:
        'بلات فيت منصة تدريب رياضي تعمل في الإنتاج. ينشر المدرب باقاته ويسند خطط التمرين والتغذية ويتابع كل متدرب، بينما يتبع المتدرب برنامجه اليومي ويسجل تقدمه ويتواصل مع مدربه من تطبيق موبايل واحد، مع لوحة إدارة لتشغيل المنصة.',
      problem:
        'يحتاج المدربون إلى مكان واحد لإدارة الخطط والاشتراكات والمتابعة، بينما يحتاج المتدربون إلى برنامج يومي واضح.',
      solution:
        'باك إند Modular Monolith باستخدام ASP.NET Core يخدم تطبيق Flutter ولوحة إدارة Angular، مع محادثات عبر SignalR ومهام مجدولة وإشعارات فورية.',
      role:
        'مهندس باك إند في Bego ضمن فريق: حولت متطلبات العميل إلى قواعد عمل، وبنيت معظم مزايا الخطط والاشتراكات والمتابعة. تطبيق Flutter ولوحة إدارة Angular من تنفيذ زملائي في الفريق.',
      features: [
        'خطط تمرين وتغذية بتاريخ بداية ونهاية، مع بدائل للوجبات',
        'تسجيل يومي للتمارين والوجبات مع متابعة نسبة الالتزام',
        'باقات للمدربين، والموافقة على الاشتراكات، وحدود للدعوات المجانية',
        'نماذج مخصصة ومهام واجتماعات وتقويم موحد',
        'محادثات لحظية وإشعارات فورية ورسائل تلقائية',
        'إحالات للمدربين ولوحة إدارة',
      ],
      architecture: [
        'Modular Monolith باستخدام ASP.NET Core مقسم إلى وحدات Identity وClient وCoach وAdmin وMessaging وNotifications وBackground Jobs',
        'واجهة API واحدة خلف Nginx تخدم تطبيق Flutter ولوحة إدارة Angular',
        'قاعدة بيانات PostgreSQL عبر Entity Framework Core، مع Redis للكاش وAmazon S3 للوسائط',
        'SignalR Hub للمحادثات اللحظية، وFirebase Cloud Messaging للإشعارات',
        'مهام Hangfire تعمل داخل الـ API لتنبيهات الاجتماعات والرسائل التلقائية وانتهاء الاشتراكات والخطط',
      ],
      challenges: [
        'السماح باشتراك نشط واحد وطلب معلق واحد فقط لكل متدرب',
        'الحفاظ على تزامن claims المستخدم عند تغير حالة الاشتراك',
        'منع ضياع تنبيهات الاجتماعات المجدولة عند تأخر تشغيل المهمة',
        'تحديد تمرين كل يوم اعتمادا على تاريخ بداية الخطة',
      ],
    },
  },
  taqyeem: {
    title: 'تقييم',
    summary:
      'منصة اختبارات وتقييم تعليمي عربية متعددة المستأجرين، تجمع بنوك الأسئلة والمعادلات الرياضية (KaTeX/MathLive)، ومراجعة أخطاء الطلاب، وبوابة أولياء الأمور، وخادم Teacher MCP للذكاء الاصطناعي، وتطبيق أندرويد مرافق للاختبارات المحمية.',
    detail: {
      overview:
        'تقييم منصة SaaS عربية متكاملة ومتعددة المستأجرين لإدارة الاختبارات التعليمية، تخدم المعلمين والطلاب وأولياء الأمور ومديري المنصة. تجمع بين بناء بنوك الأسئلة وإدارة دورة حياة الاختبار والتصحيح والتحليلات التلقائية، وتدريب الطالب على أخطائه، وربط أدوات الذكاء الاصطناعي عبر خادم Teacher MCP بصلاحيات محددة، وتطبيق أندرويد مخصص للاختبارات المحمية.',
      problem:
        'يحتاج المعلمون إلى منصة تقييم عربية RTL موثوقة تدعم كتابة المعادلات الرياضية والكيميائية، واستيراد الأسئلة عبر CSV، وسياسات مرنة للتصحيح وإظهار النتائج، ومتابعة ولي الأمر، وتقديم اختبارات محمية — مع الحفاظ على عزل تام بين المستأجرين وجاهزية عالية للإنتاج.',
      solution:
        'باك إند متعدد المستأجرين بـ ASP.NET Core 10 وPostgreSQL مع واجهة Angular 22 وإشعارات فورية عبر SignalR، وخادم Streamable HTTP MCP بدون حالة لتسريع عمل المعلم بالذكاء الاصطناعي، وتطبيق Flutter مرافق لأندرويد يعتمد على تذاكر انتقال مشفرة قصيرة العمر وFLAG_SECURE للاختبارات المحمية — مع نشر إنتاجي بـ Docker Compose خلف Caddy ونسخ احتياطي مستمر عبر pgBackRest إلى S3.',
      role:
        'مهندس منتج وFull-Stack: صممت وبنيت معمارية الباك إند متعددة المستأجرين بـ .NET 10، ومخطط قاعدة بيانات PostgreSQL، وأنظمة المصادقة والتفويض، وخادم Teacher MCP، وواجهة Angular 22 العربية، وتطبيق Flutter للأندرويد، وبنية النشر الإنتاجية.',
      features: [
        'مساحات عمل متعددة المستأجرين للمعلمين مع تسجيل ذاتي وفترة تجريبية وإدارة المستأجرين من مديري المنصة',
        'بنوك أسئلة مرتبطة بالصفوف الدراسية، ومجلدات، ووسوم، ومستويات صعوبة، ومعاينة/استيراد CSV، وتوليد اختبارات تلقائي بالتصفية',
        'محرر وعرض متكامل للمعادلات الرياضية والكيميائية باستخدام MathLive وKaTeX وLaTeX وmhchem',
        'دورة حياة كاملة للاختبار: جدولة، مؤقت زمني، خلط الأسئلة والخيارات، سياسات المحاولات وإظهار الإجابات، ومشاركة عبر رابط أو كود أو QR',
        'تصحيح تلقائي، وتحليلات دقة الأسئلة، وتصدير النتائج بصيغة CSV متوافقة مع Excel، ووضع تدريب الطالب على أخطائه السابقة',
        'بوابة استعلام لولي الأمر (/parent) باستخدام كود استعلام قابل للمشاركة والتدوير دون كشف الدرجات غير المعلنة',
        'خادم Teacher MCP عبر Streamable HTTP برموز Bearer قابلة للإلغاء لتمكين أدوات الذكاء الاصطناعي من إدارة الأسئلة والاختبارات وتحليل النتائج ضمن صلاحيات المعلم',
        'وضع الاختبار المحمي عبر تطبيق Flutter للأندرويد مع FLAG_SECURE وتذاكر انتقال صالحة لـ 60 ثانية (SHA-256) وجلسات MobileExam معزولة',
        'إشعارات فورية عبر SignalR مع تحكم مستقل في صندوق الإشعارات والجدولة وإعلانات المنصة',
      ],
      architecture: [
        'واجهة ASP.NET Core 10 API متعددة المستأجرين بعزل كامل للأدوار والمستأجرين عبر مديري المنصة والمعلمين والطلاب وأولياء الأمور',
        'تطبيق Angular 22 عربي RTL مع نظام Design Tokens موحد ومحرر معادلات KaTeX/MathLive وعميل SignalR',
        'نقطة نهاية Streamable HTTP MCP بدون حالة ومحمية برموز Bearer مخصصة وقابلة للإلغاء للمعلم',
        'تطبيق Flutter لأندرويد يعتمد على HTTPS App Links وQR وتذاكر استخدام واحد وفهرس فريد للجلسات النشطة في PostgreSQL',
        'نشر Docker Compose إنتاجي خلف Caddy بـ HTTPS تلقائي مع أرشفة WAL مستمرة لـ PostgreSQL على S3 عبر pgBackRest',
      ],
      challenges: [
        'فرض عزل صارم للمستأجرين والصلاحيات عبر رموز JWT للويب ورموز Teacher MCP وجلسات MobileExam المنفصلة',
        'تصميم استبدال تذاكر الاختبار المحمي واستعادة الجلسة بأمان ضد التزامن دون فقدان إجابات الطالب أو الموعد النهائي على الخادم',
        'دعم تجربة RTL عربية متقنة جنبًا إلى جنب مع المعادلات الرياضية والكيميائية (LTR) عبر KaTeX وMathLive',
        'تأمين بيئة الإنتاج بحاويات غير جذرية وشبكة داخلية لقاعدة البيانات ونسخ احتياطي تلقائي بـ pgBackRest واختبارات Playwright',
      ],
    },
  },
  nabra: {
    title: 'نبرة',
    summary:
      'تطبيق أندرويد يعمل بدون إنترنت بالكامل للتعرّف على قارئ القرآن الكريم (CAM++ + ResNet34 + RBF-SVM) والسورة والآيات المتلوة (Conformer-CTC + Smith-Waterman) محليًا على الجهاز عبر Sherpa ONNX وFlutter.',
    detail: {
      overview:
        'نبرة هو مشروع تعلم آلي تطبيقي وتطبيق أندرويد عربي يعمل بالكامل دون إنترنت للإجابة عن سؤال بسيط: من هو القارئ، وما السورة والآيات التي يتلوها؟ يجمع التطبيق بين تضمينات المتحدثين المدربة مسبقًا، وتعلم الآلة الكلاسيكي، والتعرف الصوتي المخصص للقرآن، ومحاذاة السلاسل النصية على الجهاز مباشرة دون الحاجة إلى خادم أو اتصال بالإنترنت.',
      problem:
        'تحديد قارئ القرآن والمقطع المتلو بدقة من تسجيلات قصيرة بالميكروفون أو مقاطع وسائط مشتركة يعتمد عادةً على خدمات سحابية، ويواجه صعوبة مع الآيات الجزئية أو المكررة، كما يخاطر بعرض مخرجات التعرف الصوتي الخام بدلًا من النص القرآني الصحيح.',
      solution:
        'معمارية استدلال ثنائية تعمل محليًا وبشكل متتابع داخل Dart Isolates في الخلفية عبر Sherpa ONNX: دمج موزون ومطبّع L2 لتضمينات CAM++ (75%) وResNet34 (25%) مع مصنف OvR RBF-SVM مصدّر بصيغة QSVM v3 مدمجة (float16)، إلى جانب نموذج Conformer-CTC INT8 للتعرف الصوتي القرآني وفهرس معكوس ومحاذاة Smith-Waterman أمام المصحف العثماني الموثق.',
      role:
        'مهندس تعلم آلي وتطبيقات موبايل: بنيت خط تدريب وتقييم التعرف على القراء بـ Python، وصدّرت مصنف SVM المدمج ليعمل مباشرة بـ Dart، وقارنت بين نماذج Tiny وSmall INT8 للتعرف على القرآن، وصممت محرك التطبيع ومحاذاة Smith-Waterman، وطورت تطبيق Flutter وKotlin العربي بالكامل بدون إنترنت.',
      features: [
        'تعرّف محلي بالكامل على الجهاز بنسبة 100% دون الحاجة لأذونات إنترنت أو API سحابي',
        'التعرّف على 31 قارئًا مسجلًا (بدقة تصنيف 89.83% وMacro-F1 بنسبة 87.88%) مع رفض التوقعات منخفضة الثقة للقراء غير المعروفين',
        'تحديد السورة والآيات المتلوة بما يشمل أجزاء الآيات ونطاقات الآيات المتتالية عبر 114 سورة (6,236 آية)',
        'عرض النص القرآني العثماني الموثق من قاعدة البيانات المحلية بدلًا من عرض النص الخام الناتج عن ASR',
        'التعامل الذكي مع الآيات المكررة والمقاطع الملتبسة دون فرض موضع واحد خاطئ',
        'دعم التسجيل من الميكروفون (10 ثوانٍ)، واستيراد ملفات الصوت والفيديو، والمشاركة المباشرة عبر Android Share Sheet',
        'سجل محلي للنتائج السابقة والمراجع القرآنية يُعرض فورًا دون إعادة تشغيل الاستدلال',
        'واجهة عربية RTL متكاملة بخط Cairo للواجهة وخط Amiri للقرآن مع دعم الوضع الفاتح والداكن',
      ],
      architecture: [
        'فك ترميز صوتي أصلي على أندرويد لتحويل تسجيلات الميكروفون والصوت والفيديو والوسائط المشتركة إلى 16 kHz mono PCM',
        'محرك القارئ: دمج موزون بـ 768 بُعدًا من 3D-Speaker CAM++ (75%) وWeSpeaker ResNet34 (25%) وتصنيفه عبر OvR RBF-SVM بصيغة float16 في Dart مع عتبة رفض',
        'محرك المقاطع القرآنية: نموذج INT8 Conformer-CTC للتعرف الصوتي القرآني (34.41 MiB) يعمل عبر Sherpa ONNX على المعالج',
        'تطبيع حتمي للنص القرآني، وفهرس معكوس للكلمات والثنائيات والثلاثيات، ومحاذاة محلية بخوارزمية Smith-Waterman',
        'تنسيق متتابع داخل Dart Isolates في الخلفية لدمج نتائج المحركين المستقلين في واجهة موحدة وسجل محلي',
      ],
      challenges: [
        'تقليل التنافس على المعالج واستهلاك الذاكرة القصوى على الهاتف عبر تشغيل محركي الاستدلال بشكل متتابع بعيدًا عن خيط الواجهة',
        'تصدير نموذج scikit-learn OvR RBF-SVM إلى صيغة ثنائية مدمجة QSVM v3 بـ float16 مع حساب النتيجة مباشرة بـ Dart',
        'التسامح مع أخطاء التفريغ الصوتي والآيات غير المكتملة والبسملة والعبارات المكررة مع رفض المقاطع غير القرآنية',
        'منع تسرب البيانات أثناء تدريب نماذج القراء عبر إزالة التكرارات وتنقية الملفات الخاطئة ومحاكاة الميكروفون والصدى',
      ],
    },
  },
  balegh: {
    title: 'بليغ',
    summary: 'منصة تعليمية عربية تعمل في الإنتاج للاستعداد لاختبارات القدرات والتحصيلي، تجمع الدورات والاختبارات والمحتوى التعليمي المحمي وإدارة الصلاحيات وبنية تحتية على AWS.',
    detail: {
      overview: 'بليغ منصة تعليمية عربية حية موجهة للاستعداد لاختبارات القدرات الكمي واللفظي والتحصيلي. تجمع دليل الدورات العام، وتجربة الطالب التعليمية، وإدارة المحتوى والدورات، والاختبارات، والملفات، وإدارة الوصول، والأدوات التشغيلية في نظام إنتاجي واحد.',
      problem: 'كان المطلوب تقديم محتوى تعليمي عربي منظم بتجربة RTL قوية، مع الحفاظ على أمان الدروس والملفات والاختبارات والنتائج وعمليات الإدارة وسهولة التحكم فيها. كذلك كان لابد أن يكون النظام منتجا حقيقيا قابلا للنشر والتشغيل، وليس مجرد تطبيق تجريبي.',
      solution: 'باك إند Modular Monolith أحادي المستأجر مبني باستخدام ASP.NET Core 10 وPostgreSQL، مع واجهة Angular 20 تدعم SSR وHydration. يستخدم Redis للكاش والـ rate limiting، ويحافظ NSwag على تطابق عقد الـ API بين الباك إند والفرونت إند، بينما يعمل النظام في الإنتاج داخل Docker خلف Nginx على AWS مع تخزين الملفات على S3.',
      role: 'مهندس منتج وFull-Stack: صممت معمارية الباك إند وتدفقات الدومين، ونفذت المصادقة والتفويض المبني على الصلاحيات وواجهات API الخاصة بالتعلم والإدارة وقاعدة البيانات والبنية التحتية للإنتاج، كما شاركت في بناء واجهة Angular وتجربة RTL العربية وتدفقات الطالب والإدارة وSSR/Hydration والتكامل الكامل بين الفرونت إند والباك إند.',
      architecture: [
        'Modular Monolith باستخدام ASP.NET Core 10 ومقسم إلى وحدات Identity وStudent وAdmin وNotifications وBackground Jobs',
        'تخزين PostgreSQL من خلال Entity Framework Core مع ASP.NET Core Identity للمستخدمين والأدوار',
        'تطبيق Angular 20 مع SSR وHydration وStandalone Components وعميل API مولد باستخدام NSwag',
        'Redis للكاش الموزع وحالة الـ rate limiting والتنسيق التشغيلي',
        'نشر Docker Compose على AWS EC2 خلف Nginx مع استخدام S3 لملفات ووسائط المنصة',
      ],
      challenges: [
        'بناء تجربة عربية RTL مصقولة ومتناسقة عبر الصفحات العامة وتدفقات الطالب والإدارة',
        'فرض التفويض بشكل ثابت على الدروس والملفات والاختبارات والنتائج وعمليات الإدارة المحمية',
        'تصميم تدوير آمن لـ access tokens وrefresh tokens بدون تخزين بيانات اعتماد طويلة العمر داخل المتصفح',
        'الحفاظ على تزامن عقد الفرونت إند والباك إند أثناء تطور المنتج بسرعة',
        'تأمين التطبيق والبنية التحتية بما يناسب إطلاقا عاما حقيقيا في بيئة الإنتاج',
      ],
      features: [
        'تجربة عربية بالكامل وRTL للصفحات العامة وتجربة التعلم الخاصة بالطالب',
        'دليل دورات منظم إلى أقسام ودروس وملفات ومحتوى تعليمي محمي',
        'اختبارات بمحاولات محفوظة ونتائج تاريخية ثابتة يمكن الرجوع إليها',
        'مصادقة للطلاب باستخدام JWT access tokens وجلسات refresh token دورية وآمنة',
        'أدوار وصلاحيات منفصلة للـ Owner والـ Admin والـ Student',
        'تدفقات إدارية لإنشاء الدورات والمحتوى وإدارتهما',
        'تفعيل يدوي للوصول إلى الدورات مع تدفق اشتراك وتواصل عبر WhatsApp',
        'كاش وAPI rate limiting باستخدام Redis',
        'توليد عميل Angular API من عقد OpenAPI الخاص بالباك إند باستخدام NSwag',
        'Server-side rendering وHydration لصفحات Angular العامة لتحسين سرعة التحميل',
        'تخزين ملفات الإنتاج باستخدام Amazon S3',
        'نشر Containerized على AWS خلف Nginx مع تجهيز الخادم باستخدام Ansible',
      ],
    },
  },
  eventhub: {
    summary: 'منصة لاكتشاف الفعاليات وحجز التذاكر، تشمل تدفقات للحضور والمنظمين والإدارة، ومصادقة JWT، وحجوزات، والتحقق من التذاكر عبر QR.',
    detail: {
      overview: 'نظام متكامل لإدارة الفعاليات يضم أدوارا متعددة، وحجز تذاكر رقمية، والتحقق الفوري من الحضور باستخدام QR عند الدخول.',
      problem: 'كان منظمو الفعاليات بحاجة إلى منصة واحدة تجمع إنشاء الفعاليات وبيع التذاكر وتسجيل حضور الزوار والإدارة التشغيلية.',
      solution: 'نظام ويب مبني بـ .NET يدعم أدوار Admin وOrganizer وAttendee مع إنشاء تذاكر QR والتحقق منها آليا.',
      role: 'قائد الفريق ومهندس الباك إند الرئيسي: صممت معمارية النظام ومخطط قاعدة البيانات وواجهات API الخاصة بالمستخدمين والمنظمين والإدارة، وشاركت في تقسيم المهام داخل الفريق.',
      architecture: [
        'مصادقة وتفويض متعدد الأدوار باستخدام JWT',
        'محرك لإنشاء أكواد QR لتذاكر يمكن التحقق منها',
        'تكامل ماسح QR عند موقع الفعالية لتسجيل الدخول بسرعة',
      ],
      challenges: [
        'منع الحجوزات المكررة عند وصول عدة طلبات تذاكر في الوقت نفسه',
        'تصميم مسار سريع وموثوق للتحقق من أكواد QR للمنظمين',
      ],
    },
  },
  cinemaverse: {
    summary: 'منصة متكاملة لحجز السينما تشمل اختيار المقاعد لحظيا، ودفع Stripe، وتذاكر QR، وجدولة العروض، والمهام الخلفية، وحزمة كاملة لإدارة العمليات.',
    detail: {
      overview: 'نظام كامل لإدارة السينما وحجز المقاعد يدعم حجوزات العملاء والدفع الإلكتروني وإدارة العمليات من لوحة الإدارة.',
      problem: 'تحتاج دور السينما إلى قفل لحظي للمقاعد المتاحة، واكتشاف تلقائي لتعارض مواعيد العروض، ومعالجة سريعة وموثوقة للمدفوعات.',
      solution: 'تطبيق Full-Stack باستخدام ASP.NET Core 9 وAngular 21، مع Stripe Checkout وHangfire للمهام الخلفية والتحقق الفوري من تذاكر QR.',
      role: 'مهندس باك إند: طورت REST APIs، وتسوية مدفوعات Stripe، ومهام Hangfire الخلفية، وخوارزميات اكتشاف تعارض مواعيد العروض.',
      architecture: [
        'معالجة خلفية باستخدام Hangfire لانتهاء الحجوزات المعلقة وتذكيرات العروض',
        'معالجات Webhooks خاصة ببوابة الدفع Stripe',
        'محرك جدولة عروض يكتشف تلقائيا تعارض القاعات والأوقات',
      ],
      challenges: [
        'التحكم في التزامن أثناء اختيار المقاعد في أوقات الطلب المرتفع',
        'تنظيف حجوزات المقاعد المنتهية آليا من خلال مهام خلفية موثوقة',
      ],
    },
  },
  taskmint: {
    summary: 'Telegram Mini App موجه للإنتاج يجمع عميل React وبوت تيليجرام وBackend API وتدفقات مهام ومكافآت وإحالات وسحوبات وأدوات تشغيلية.',
    detail: {
      overview: 'منصة Telegram Mini App قابلة للتوسع تسمح للمستخدمين بإكمال مهام اجتماعية ومخصصة وكسب المكافآت وإدارة شبكة الإحالات وطلب السحب مباشرة من داخل تيليجرام.',
      problem: 'التحدي كان بناء منظومة مكافآت عالية التزامن داخل تيليجرام تمنع الاحتيال الآلي وتحافظ على استجابة API سريعة جدا.',
      solution: 'Monorepo يجمع Telegram Mini App مبنيا بـ React 19 مع باك إند Express/PostgreSQL وإطار GrammY للبوت وRedis للكاش.',
      role: 'مهندس منتج Full-Stack: صممت مخطط PostgreSQL باستخدام Prisma، وواجهات Express REST APIs، وتكامل Telegram Mini App SDK، وأدوات الإدارة داخل البوت.',
      architecture: [
        'مصادقة Telegram Apps SDK والتحقق الآمن من init-data',
        'تخزين مؤقت في Redis لأرصدة المستخدمين وتتبع شجرة الإحالات',
        'مسار آلي للتحقق من المهام مع إدارة من خلال Admin Bot',
      ],
      challenges: [
        'منع إساءة استخدام الإحالات وهجمات الأتمتة والبوتات',
        'الحفاظ على واجهة موبايل سلسة بسرعة 60fps داخل Telegram WebApp',
      ],
    },
  },
  dvld: {
    title: 'نظام إدارة رخص القيادة',
    summary: 'نظام أعمال لسطح المكتب لإدارة طلبات رخص القيادة والاختبارات والإصدار والتجديد والحجز الإداري للرخص وبقية التدفقات التشغيلية.',
    detail: {
      overview: 'تطبيق مؤسسي متكامل لسطح المكتب يدير دورة حياة رخص القيادة المحلية والدولية بالكامل.',
      problem: 'تحتاج مكاتب إصدار الرخص إلى نظام موحد يدير تقييم المتقدم على مراحل، واختبارات النظر والنظري والعملي، وقواعد حجز الرخص.',
      solution: 'حل WinForms قوي بمعمارية ثلاثية الطبقات، وكائنات أعمال مخصصة في C#، وتخزين SQL Server عبر ADO.NET، وصلاحيات RBAC دقيقة.',
      role: 'مهندس برمجيات: صممت المعمارية ثلاثية الطبقات Data Access وBusiness Logic وUI، ونفذت تدفقات إصدار الرخص متعددة المراحل.',
      architecture: [
        'معمارية ثلاثية الطبقات تفصل Data Access وBusiness Logic وواجهة المستخدم',
        'State machine لحالة الطلب عبر مراحل New وCancelled وCompleted',
        'سجل مالي لعمليات حجز الرخص والإفراج عنها',
      ],
      challenges: [
        'فرض قواعد أعمال معقدة على اختبارات النظر والنظري والقيادة العملية',
        'إدارة قيود إصدار الرخص الدولية وسجل تاريخ السائق',
      ],
    },
  },
  'blood-bank': {
    title: 'نظام إدارة بنك الدم',
    summary: 'نظام تشغيلي لسطح المكتب لإدارة المتبرعين ومخزون الدم والمرضى وعمليات نقل الدم والتوافق والتقارير وصلاحيات الموظفين.',
    detail: {
      overview: 'نظام طبي لسطح المكتب لإدارة المخزون وتتبع جمع وحدات الدم وفحوص التوافق وطلبات نقل الدم وتواريخ الصلاحية.',
      problem: 'تواجه بنوك الدم تحديات حساسة للغاية مثل دقة توافق فصائل الدم ومراقبة انتهاء الصلاحية وفرض صلاحيات وصول صارمة.',
      solution: 'نظام سطح مكتب يوفر مراقبة لحظية لمخزون الدم، وخوارزميات تلقائية لمطابقة التوافق، وتنبيهات انخفاض المخزون، وسجلات تدقيق كاملة.',
      role: 'مطور مشارك: نفذت طبقة الوصول إلى البيانات، وخوارزميات مطابقة الدم، ومنطق تتبع انتهاء الصلاحية، وأمان الموظفين المبني على الأدوار.',
      architecture: [
        'محرك تقييم لمصفوفة توافق فصائل الدم',
        'تتبع صلاحية الوحدات مع تحويلها تلقائيا إلى حالة الحجر عند الحاجة',
        'أمان مبني على الأدوار لتقييد عمليات المرضى ونقل الدم',
      ],
      challenges: [
        'الوصول إلى منطق مطابقة بدون أخطاء لمنع أي اعتماد غير آمن لعملية نقل دم',
        'تصميم تنبيهات تلقائية لانخفاض المخزون واقتراب انتهاء صلاحية الوحدات',
      ],
    },
  },
  'how-to-train-your-ai': {
    summary: 'تجربة Unity من منظور الشخص الأول تعتمد على السرد، يتدرب فيها الروبوت من خلال أنظمة لعب مترابطة ومجموعة من الألعاب المصغرة.',
    detail: {
      overview: 'لعبة ألغاز سردية من منظور الشخص الأول مبنية باستخدام Unity 6، تشمل التبديل بين منظور اللاعب والروبوت، وAI Navigation، وألعاب تدريب مصغرة.',
      problem: 'تصميم ألعاب مصغرة ممتعة تؤثر بشكل مباشر على إحصائيات الروبوت الدائمة وعلى نتائج اللعب لاحقا.',
      solution: 'معمارية C# معيارية قائمة على الأحداث داخل Unity 6 باستخدام ScriptableObjects وCinemachine لانتقالات الكاميرا ومسارات حركة مخصصة.',
      role: 'مساهم في أنظمة اللعب ومطور Mini-Game 1: أنشأت منطق اللعبة المصغرة الأولى، وقنوات الأحداث باستخدام ScriptableObject، ومعالجات تفاعل الروبوت.',
      architecture: [
        'معمارية أحداث باستخدام ScriptableObject تفصل الألعاب المصغرة عن الحالة العامة للعبة',
        'State machine للتحكم في منظور اللاعب والروبوت',
        'خوارزمية A* مخصصة لاكتشاف المسار مع اكتشاف حالات التعطل',
      ],
      challenges: [
        'ضمان انتقالات كاميرا سلسة أثناء التبديل بين الشخصيات',
        'موازنة صعوبة الألعاب المصغرة بحيث تؤثر بشكل منطقي على تطور إحصائيات الروبوت',
      ],
    },
  },
  'keyword-guard': {
    summary: 'بوت إشراف لتيليجرام يكتشف المحتوى العربي المحظور أو المموه ويطبق قواعد المجموعة تلقائيا.',
    detail: {
      overview: 'بوت عالي الأداء لإدارة المجموعات العربية يجمع تطبيع النصوص وإزالة التشكيل والمطابقة التقريبية والتنفيذ التلقائي للعقوبات.',
      problem: 'يمكن للمخالفين تجاوز فلاتر الكلمات البسيطة بإضافة التشكيل أو الرموز أو التطويل أو تغييرات في الحروف العربية.',
      solution: 'بوت Python مزود بمسار مخصص لتطبيع اللغة العربية مع RapidFuzz لاكتشاف المخالفات المموهة بدرجة موثوقة.',
      role: 'المطور الوحيد: بنيت خوارزميات تطبيع النصوص، ومعالجات أحداث Pyrogram، ومحرك القواعد، وإعداد النشر باستخدام Docker.',
      architecture: [
        'تطبيع عربي متعدد المراحل يشمل إزالة التشكيل والرموز وتوحيد الحروف',
        'حساب تشابه النص باستخدام RapidFuzz مقابل قوائم القواعد المحظورة',
        'معالج رسائل Async باستخدام Pyrogram مع تنفيذ تلقائي للحذف أو الكتم أو الحظر',
      ],
      challenges: [
        'معالجة عدد كبير من الرسائل بدون تجاوز rate limits الخاصة بتيليجرام',
        'تقليل النتائج الإيجابية الخاطئة مع العبارات العربية المركبة',
      ],
    },
  },
  'study-tracker': {
    summary: 'منصة لتتبع جلسات المذاكرة تشمل الأهداف والاستمرارية ولوحات صدارة متعددة وإدارة الملف الشخصي وطبقة إدارية.',
    detail: {
      overview: 'منصة إنتاجية تساعد الطلاب على تسجيل ساعات المذاكرة والحفاظ على الاستمرارية اليومية والمنافسة من خلال لوحات الصدارة.',
      problem: 'يصعب على كثير من الطلاب الحفاظ على الاستمرارية بدون رؤية واضحة للتقدم والأهداف ونوع من المحاسبة الاجتماعية الودية.',
      solution: 'منصة ASP.NET Core 8 MVC توفر حساب الاستمرارية وتتبع الأهداف وقص صور الحساب وإدارة كاملة من لوحة الإدارة.',
      role: 'مطور Full-Stack: بنيت MVC Controllers، ونماذج EF Core، وخوارزميات حساب الاستمرارية، وواجهة Tailwind.',
      architecture: [
        'مصادقة ASP.NET Core Identity مع امتدادات مخصصة للملف الشخصي',
        'استعلامات تجميع لسلاسل زمنية يومية وأسبوعية وشهرية',
        'معالجة وقص صور الملفات الشخصية على الخادم باستخدام ImageSharp',
      ],
      challenges: [
        'التعامل مع المناطق الزمنية للحفاظ على دقة الاستمرارية اليومية',
        'تحسين استعلامات SQL الخاصة بلوحات الصدارة عبر عدد كبير من سجلات الدراسة',
      ],
    },
  },
  'kau-medreg': {
    summary: 'تدفق تسجيل جامعي عبر تيليجرام مع تحقق من البيانات وملفات شخصية قابلة للتعديل وتخزين محلي ومزامنة Google Sheets وإشعارات للإدارة.',
    detail: {
      overview: 'بوت تسجيل آلي يسهل ضم طلاب الجامعة من خلال نموذج محادثي خطوة بخطوة مع مزامنة مباشرة إلى Google Sheets.',
      problem: 'جمع أرقام الطلاب والبريد الجامعي والمسارات الأكاديمية يدويا كان يسبب بطئا وأخطاء إدخال وتكرار بيانات.',
      solution: 'بوت Python محادثي يتحقق من صيغ البريد والرقم الجامعي، ويسمح بتحديث الملف الشخصي، ويرسل إشعارات للإدارة، ويزامن البيانات مع Google Sheets لحظيا.',
      role: 'مطور: صممت الـ finite state machine للمحادثة، وقواعد التحقق، وتكامل Google Sheets من خلال gspread API.',
      architecture: [
        'Conversation handler يحتفظ بحالة خطوات التسجيل',
        'Regex للتحقق من نطاق البريد الجامعي وصيغة الرقم الجامعي',
        'مزامنة في background thread مع Google Sheets API باستخدام gspread',
      ],
      challenges: [
        'التعامل مع حدود الحصة الخاصة بـ Google Sheets API أثناء فترات التسجيل المزدحمة',
        'السماح للمستخدمين الحاليين بعرض بيانات ملفاتهم وتحديثها بسهولة',
      ],
    },
  },
  uniconnect: {
    summary: 'منصة لمطابقة فرق مشاريع التخرج تشمل اكتشاف الطلاب والتصفية حسب المهارات والمسار وتعديل الملف بتأكيد OTP وإدارة الطلبات.',
    detail: {
      overview: 'منصة ويب تربط طلاب الجامعة الذين يشكلون فرق مشاريع التخرج بناء على المهارات المتكاملة والمسارات الأكاديمية.',
      problem: 'يواجه طلاب مشاريع التخرج صعوبة في إيجاد زملاء يمتلكون مهارات محددة مثل تصميم UI أو تطوير الباك إند أو الأنظمة المضمنة.',
      solution: 'تطبيق Next.js يضم تصفية ديناميكية للمهارات، وتحقق OTP عبر البريد، وبحثا في دليل الطلاب، وإشرافا من الإدارة.',
      role: 'مطور Full-Stack: أنشأت Next.js API routes، ومخططات MongoDB، والتحقق عبر Resend email OTP، ومكونات UI عربية وإنجليزية.',
      architecture: [
        'Next.js Server Actions وAPI routes للبحث في الدليل والتصفية',
        'مخطط MongoDB باستخدام Mongoose مع تحسين فهارس المهارات',
        'خدمة مصادقة OTP عبر البريد باستخدام Resend',
      ],
      challenges: [
        'تحسين البحث في دليل الطلاب مع وسوم مهارات ديناميكية',
        'تصميم دليل متجاوب ونظيف يدعم المحتوى العربي',
      ],
    },
  },
}

const termArabic: Record<string, string> = {
  'QR Tickets': 'تذاكر QR',
  'Team Lead': 'قيادة الفريق',
  'Three-Tier Architecture': 'معمارية ثلاثية الطبقات',
  Inventory: 'المخزون',
  'Gameplay Systems': 'أنظمة اللعب',
  'Event-Driven': 'قائم على الأحداث',
  'Telegram Bot': 'بوت تيليجرام',
  'Arabic NLP': 'معالجة اللغة العربية',
  'Fuzzy Matching': 'مطابقة تقريبية',
  Validation: 'التحقق',
  Automation: 'الأتمتة',
  Email: 'البريد الإلكتروني',
  Responsive: 'متجاوب',
  'REST API': 'REST API',
  'Multi-Tenant SaaS': 'SaaS متعدد المستأجرين',
  'On-Device AI': 'ذكاء اصطناعي محلي',
}

function localizeTerm(value: string, language: Language) {
  if (language === 'en') return value
  return termArabic[value] ?? value
}

export function localizeProject(project: PortfolioProject, language: Language): PortfolioProject {
  if (language === 'en') return project

  const translation = projectArabic[project.id]
  if (!translation) return project

  return {
    ...project,
    title: translation.title ?? project.title,
    summary: translation.summary,
    tags: project.tags.map((tag) => localizeTerm(tag, language)),
    detail: {
      ...project.detail,
      overview: translation.detail.overview,
      problem: translation.detail.problem,
      solution: translation.detail.solution,
      role: translation.detail.role,
      stack: project.detail.stack.map((item) => localizeTerm(item, language)),
      architecture: translation.detail.architecture,
      challenges: translation.detail.challenges,
      ...(project.detail.features
        ? { features: translation.detail.features ?? project.detail.features }
        : {}),
    },
  }
}

type ScreenshotTranslation = Pick<ProjectScreenshot, 'title' | 'description'>

const screenshotArabic: Record<string, ScreenshotTranslation[]> = {
  reboot: [
    { title: 'محرر البلوكات', description: 'مسار التوصيل في الفصل الثالث مبني ببلوك تكرار وأربعة أوامر.' },
    { title: 'تشغيل الكود', description: 'تمييز السطر الجاري تنفيذه مع تسجيل كل خطوة في سجل التنفيذ.' },
    { title: 'البرمجة بالعربية', description: 'حلقة التوصيل نفسها بالعامية المصرية داخل محرر من اليمين لليسار.' },
    { title: 'المعلم الذكي HUB', description: 'HUB يجيب بالإنجليزية والعربية بجانب اللعبة.' },
    { title: 'طلب من السكان', description: 'إحدى سكان المخيم تطلب كشاف إضاءة على اللاعب أن يبرمجه.' },
    { title: 'مدينتي', description: 'عرض ثلاثي الأبعاد للقراءة فقط لمدينة محفوظة مع تفاصيل العربة.' },
    { title: 'تقدمي', description: 'صفحة التقدم بالعربية مع مسار الفصول وملخص لولي الأمر.' },
  ],
  balegh: [
    { title: 'الصفحة الرئيسية', description: 'الواجهة العربية الرئيسية التي تقدم بليغ وتجربة التعلم ومسارات الاستعداد لاختبار القدرات.' },
    { title: 'دليل الدورات', description: 'دليل عام لاكتشاف الدورات المتاحة وفتح مسار التعلم الخاص بكل دورة.' },
    { title: 'تسجيل دخول الطالب', description: 'واجهة مصادقة آمنة للوصول إلى الدورات المسجل بها الطالب وتقدمه واختباراته ونتائجه.' },
    { title: 'إنشاء حساب', description: 'تدفق تسجيل عربي لإنشاء حساب متعلم جديد على المنصة.' },
    { title: 'استعادة كلمة المرور', description: 'تدفق يساعد الطالب على استعادة الوصول إلى حسابه عند فقدان كلمة المرور.' },
    { title: 'تسجيل دخول الإدارة', description: 'بوابة دخول منفصلة للمشرفين ومديري المحتوى المصرح لهم.' },
    { title: 'الأسئلة الشائعة', description: 'صفحة عامة تجيب عن الأسئلة المتكررة حول الدورات والاستعداد والوصول واستخدام المنصة.' },
    { title: 'الدعم', description: 'صفحة توضح قنوات المساعدة والتواصل المتاحة للطلاب.' },
    { title: 'تواصل معنا', description: 'واجهة عامة لإرسال الاستفسارات والتواصل مباشرة مع فريق بليغ.' },
    { title: 'سياسة الخصوصية', description: 'صفحة توضح كيفية التعامل مع بيانات الطلاب والحسابات داخل المنصة.' },
    { title: 'شروط الاستخدام', description: 'صفحة عامة توضح القواعد والشروط التي تحكم استخدام منصة بليغ.' },
    { title: 'حالة إيقاف التسجيل', description: 'حالة بديلة تظهر عندما يكون إنشاء الحسابات الجديدة متوقفا مؤقتا مع استمرار تسجيل دخول المستخدمين الحاليين.' },
    { title: 'دورة التأسيس اللفظي', description: 'صفحة تفاصيل دورة التأسيس اللفظي وتعرض هيكل الدورة ومحتواها التعليمي.' },
    { title: 'دورة التدريب اللفظي', description: 'صفحة تفاصيل مسار التدريب اللفظي الموجه للممارسة والاستعداد لأسئلة القدرات.' },
  ],
  cinemaverse: [
    { title: 'إدارة المستخدمين', description: 'واجهة إدارية لمراجعة حسابات مستخدمي المنصة وإدارتها.' },
    { title: 'تفاصيل المستخدم', description: 'عرض إداري مفصل لبيانات مستخدم واحد ومعلومات حسابه.' },
    { title: 'إدارة الفروع', description: 'واجهة لإدارة فروع السينما ومعلومات التشغيل الخاصة بها.' },
    { title: 'لوحة تحكم الإدارة', description: 'لوحة تشغيل تعرض أهم مؤشرات إدارة السينما والاختصارات الأساسية.' },
    { title: 'حجز فيلم', description: 'تدفق العميل لاختيار عرض سينمائي وإتمام الحجز.' },
    { title: 'تعديل القاعة', description: 'واجهة إدارية لتعديل إعدادات القاعة وبياناتها.' },
    { title: 'إدارة الأفلام', description: 'دليل الأفلام الإداري لإدارة العناوين المتاحة على المنصة.' },
    { title: 'إدارة مواعيد العروض', description: 'واجهة جدولة لمراجعة مواعيد العروض وإدارتها.' },
    { title: 'إدارة التذاكر', description: 'واجهة إدارية لتتبع التذاكر الصادرة وسجلات الحجز.' },
    { title: 'تفاصيل الفرع', description: 'عرض مفصل لبيانات فرع سينما وإعداداته.' },
    { title: 'تفاصيل الفيلم — الإدارة', description: 'عرض إداري لتفاصيل الفيلم والمعلومات المطلوبة لإدارته.' },
    { title: 'تفاصيل التذكرة', description: 'عرض مفصل لسجل تذكرة وحجز محدد.' },
    { title: 'الحجوزات', description: 'قائمة إدارية لمراجعة الحجوزات عبر العروض المختلفة.' },
    { title: 'الصفحة الرئيسية للعملاء', description: 'واجهة السينما العامة التي تعرض الأفلام والمحتوى المتاح.' },
    { title: 'تفاصيل الفيلم', description: 'صفحة موجهة للعميل تعرض معلومات الفيلم قبل الحجز.' },
    { title: 'دليل الأفلام', description: 'تجربة تصفح لاكتشاف الأفلام المتاحة حاليا.' },
    { title: 'الدفع', description: 'خطوة إتمام الدفع وإنهاء حجز السينما.' },
  ],
  dvld: [
    { title: 'طلب رخصة', description: 'تدفق إنشاء ومعالجة طلب جديد للحصول على رخصة قيادة.' },
    { title: 'تفاصيل الطلب', description: 'عرض مفصل لطلب الرخصة وحالته الحالية ومعلومات المعالجة.' },
    { title: 'تسجيل الدخول', description: 'واجهة دخول آمنة للموظفين للوصول إلى نظام إدارة الرخص.' },
    { title: 'لوحة التحكم الرئيسية', description: 'مساحة العمل الأساسية لخدمات الرخص والطلبات والاختبارات والإدارة.' },
    { title: 'إدارة الأشخاص', description: 'واجهة للبحث في سجلات الأشخاص ومراجعتها وتحديثها.' },
  ],
  'blood-bank': [
    { title: 'تفاصيل وحدة الدم', description: 'بطاقة مفصلة تعرض البيانات المطلوبة لتتبع وحدة دم داخل المخزون.' },
    { title: 'لوحة مخزون الدم', description: 'لوحة التحكم الرئيسية لمراقبة المخزون والنشاط التشغيلي لبنك الدم.' },
    { title: 'تسجيل تبرع', description: 'تدفق تسجيل زيارة المتبرع وبدء عملية تبرع جديدة.' },
    { title: 'تفاصيل التبرع', description: 'واجهة متابعة تحتوي على البيانات المسجلة أثناء عملية التبرع.' },
    { title: 'البحث عن توافق', description: 'تدفق للعثور على وحدات دم مناسبة لطلب مريض.' },
    { title: 'تسجيل دخول الموظفين', description: 'واجهة مصادقة للموظفين للوصول إلى نظام إدارة بنك الدم.' },
    { title: 'إدارة المتبرعين', description: 'دليل المتبرعين لمراجعة السجلات والأهلية وتاريخ التبرعات.' },
    { title: 'تم العثور على توافق', description: 'حالة النتيجة التي تعرض تطابقا متوافقا تم العثور عليه بواسطة النظام.' },
  ],
  'how-to-train-your-ai': [
    { title: 'حوار القصة الأول', description: 'لحظة حوار سردية تدفع أحداث القصة وأهداف اللاعب إلى الأمام.' },
    { title: 'حوار القصة الثاني', description: 'مشهد حوار آخر من السرد وتفاعل الشخصيات داخل اللعبة.' },
    { title: 'الصورة الرئيسية للعبة', description: 'الصورة الرئيسية التي تمثل التوجه البصري العام للمشروع.' },
    { title: 'رسالة الجد', description: 'رسالة سردية تقدم جزءا مهما من قصة اللعبة.' },
    { title: 'بوابة المنزل', description: 'البيئة الخارجية عند مدخل المنزل الموروث.' },
    { title: 'المنزل', description: 'المنزل الموروث الذي يمثل موقعا محوريا في القصة.' },
    { title: 'القائمة الرئيسية', description: 'واجهة الدخول لبدء تجربة اللعبة والتنقل بين خياراتها.' },
    { title: 'الروبوت قبل التدريب', description: 'حالة الروبوت مباشرة قبل بدء لعبة المعايرة المصغرة الأولى.' },
    { title: 'لقطة لعب 1', description: 'لقطة إضافية من داخل اللعبة ضمن توثيق المشروع.' },
    { title: 'لقطة لعب 2', description: 'لقطة إضافية من داخل اللعبة ضمن توثيق المشروع.' },
    { title: 'لقطة لعب 3', description: 'لقطة إضافية من داخل اللعبة ضمن توثيق المشروع.' },
    { title: 'نتيجة المعايرة', description: 'شاشة نتيجة توضح أداء اللاعب في لعبة معايرة الروبوت الأولى.' },
    { title: 'معايرة التحكم — تفاصيل', description: 'عرض مفصل من تحدي التدريب الأول الخاص بمعايرة التحكم في الروبوت.' },
    { title: 'معايرة التحكم', description: 'اللعبة المصغرة الأولى التي يعاير فيها اللاعب أنظمة حركة الروبوت.' },
    { title: 'كفاءة المسار — تفاصيل', description: 'عرض مفصل للتحدي التدريبي الثاني وقيود الحركة داخله.' },
    { title: 'تجربة كفاءة المسار', description: 'اللعبة المصغرة الثانية التي تركز على جمع الهدف مع تحسين المسار واستهلاك الطاقة.' },
    { title: 'نتيجة مطابقة الإشارة', description: 'حالة إتمام لغز تدريب الروبوت الثالث.' },
    { title: 'مطابقة الإشارة — تفاصيل', description: 'عرض مفصل للغز من لعبة التدريب المصغرة الثالثة.' },
    { title: 'تدريب مطابقة الإشارة', description: 'اللعبة المصغرة الثالثة المبنية على المنطق المكاني ووضع العناصر وقواعد المطابقة.' },
  ],
  uniconnect: [
    { title: 'لوحة تحكم الإدارة', description: 'واجهة إدارية لمراجعة منصة مطابقة الطلاب وإدارتها.' },
    { title: 'تعديل الملف الشخصي', description: 'محرر بيانات الطالب والمسار ومجموعة المهارات.' },
    { title: 'الصفحة الرئيسية', description: 'واجهة البداية التي تقدم منصة البحث عن فرق مشاريع التخرج.' },
    { title: 'دليل الطلاب', description: 'دليل قابل للبحث لاكتشاف زملاء محتملين حسب الملف والمهارات.' },
  ],
}

export function localizeScreenshots(
  projectId: string,
  screenshots: ProjectScreenshot[],
  language: Language,
): ProjectScreenshot[] {
  if (language === 'en') return screenshots

  const translations = screenshotArabic[projectId]
  if (!translations) return screenshots

  return screenshots.map((screenshot, index) => ({
    ...screenshot,
    ...(translations[index] ?? {}),
  }))
}

export function getLocalizedCourses(language: Language): CourseItem[] {
  if (language === 'en') return coursesCatalog

  const arabicMap: Record<string, { title: string; summary: string; lessonsCount: string; tags: string[] }> = {
    'deep-learning': {
      title: 'الشبكات العصبية والتعلم العميق',
      lessonsCount: '8 دروس',
      summary: 'سلسلة أكاديمية مركزة تغطي أساسيات الشبكات العصبية، الـ Perceptron، خوارزمية Backpropagation، والـ Autoencoders.',
      tags: ['الشبكات العصبية', 'Backpropagation', 'التعلم العميق', 'بايثون'],
    },
    'big-data': {
      title: 'البيانات الضخمة وأنظمة الفهرسة والاسترجاع',
      lessonsCount: '6 دروس',
      summary: 'دورة حاسوبية تناقش معماريات البيانات الضخمة، أنظمة الفهرسة متعددة المستويات، واسترجاع البيانات ضخمة الحجم.',
      tags: ['البيانات الضخمة', 'الفهرسة والاسترجاع', 'أنظمة قواعد البيانات'],
    },
    'file-processing': {
      title: 'تنظيم ومعالجة الملفات في علوم الحاسب',
      lessonsCount: '5 دروس',
      summary: 'شرح لمفاهيم علوم الحاسب حول هياكل الملفات الفيزيائية، الفهرسة الأساسية، وتحسين تخزين وصيانة الملفات.',
      tags: ['أنظمة الملفات', 'الفهرسة الأساسية', 'هياكل البيانات'],
    },
    'pyrogram-bots': {
      title: 'برمجة بوتات التيليجرام بلغة بايثون',
      lessonsCount: '8 دروس',
      summary: 'دورة عملية كاملة لبناء بوتات تيليجرام تفاعلية وغير متزامنة باستخدام بايثون ومكتبة Pyrogram.',
      tags: ['بايثون', 'Pyrogram', 'Async', 'Telegram API', 'أتمتة'],
    },
    'assembly-x86': {
      title: 'برمجة لغة التجميع Assembly x86 (8086)',
      lessonsCount: 'أنظمة منخفضة المستوى',
      summary: 'شروحات في البرمجة منخفضة المستوى تبسط التعامل مع مسجلات معالج Intel x86 والذاكرة.',
      tags: ['Assembly x86', '8086', 'مسجلات المعالج', 'منخفض المستوى'],
    },
  }

  return coursesCatalog.map((course) => {
    const ar = arabicMap[course.id]
    if (!ar) return course
    return {
      ...course,
      title: ar.title,
      lessonsCount: ar.lessonsCount,
      summary: ar.summary,
      tags: ar.tags,
    }
  })
}

export function getLocalizedCertificates(language: Language): CertificateItem[] {
  if (language === 'en') return certificatesCatalog

  const categoryArabicMap: Record<CertificateCategory, CertificateCategory | string> = {
    'All': 'الكل',
    'C# & .NET': 'C# و .NET',
    'Algorithms & DS': 'الخوارزميات وهياكل البيانات',
    'Databases & SQL': 'قواعد البيانات و SQL',
    'Web & APIs': 'الويب والـ APIs',
    'Foundations': 'الأساسيات وعلوم الحاسب',
  }

  return certificatesCatalog.map((cert) => {
    return {
      ...cert,
      category: (categoryArabicMap[cert.category] as CertificateCategory) || cert.category,
    }
  })
}

