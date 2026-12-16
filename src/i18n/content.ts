import {
  about,
  career,
  education,
  experience,
  expertise,
  profile,
  type Category,
  type EducationItem,
  type ExperienceItem,
} from '../data/portfolioData.ts'
import { coursesCatalog, type CourseItem } from '../data/coursesCatalog.ts'
import { certificatesCatalog, type CertificateCategory, type CertificateItem } from '../data/certificatesData.ts'
import type {
  ArchitectureDiagramData,
  ContributionGroup,
  EngineeringDecision,
  FeatureGroup,
  PortfolioProject,
  ProjectPreviewBlueprint,
  ResultsAndLessons,
  TechnicalChallenge,
} from '../data/projectCatalog.ts'
import type { ProjectScreenshot } from '../data/projectImages.ts'
import type { Language } from './LanguageContext.tsx'

export const uiCopy = {
  en: {
    navFeatured: 'Selected Work',
    navExperience: 'Experience',
    navProjects: 'Projects',
    navCourses: 'Courses',
    navCertificates: 'Certificates',
    navExpertise: 'Expertise',
    navJourney: 'Journey',
    navAbout: 'About',
    navOverview: 'Overview',
    navPreview: 'Preview',
    navContribution: 'Contribution',
    navSolution: 'Solution',
    navFeatures: 'Features',
    navArchitecture: 'Architecture',
    navDecisions: 'Decisions',
    siteNavigation: 'Site navigation',
    menu: 'Menu',
    resume: 'Resume',
    heroKicker: 'Backend-focused Software Engineer · Egypt · Remote',
    heroHeading: 'Backend-focused Software Engineer specializing in',
    heroAccent: ' .NET, scalable APIs, and multi-tenant SaaS platforms.',
    heroDeck:
      'I turn business requirements into production-ready software, from database design and API development to deployment and infrastructure.',
    viewWork: 'View My Work',
    viewProjects: 'View projects',
    downloadResume: 'Download Resume',
    selectedWorkKicker: 'SELECTED WORK',
    featuredProjectsTitle: 'Featured Projects',
    featuredProjectsDeck:
      'Flagship engineering systems built end to end—highlighting multi-tenant architecture, production LMS delivery, and on-device AI.',
    myRoleLabel: 'My Role',
    highlightsLabel: 'Engineering Highlights',
    techStackLabel: 'Technology Stack',
    viewCaseStudy: 'View Case Study',
    liveDemo: 'Live Demo',
    watchDemo: 'Watch Demo',
    sourceCode: 'Source Code',
    experienceKicker: 'EXPERIENCE & EDUCATION',
    experienceTitle: 'Professional Experience',
    experienceDeck:
      'Hands-on backend and full-stack internships alongside continuous computer science study and production product delivery.',
    educationLabel: 'Education',
    careerMilestonesLabel: 'Career Timeline',
    theWork: 'MORE WORK',
    projectsTitle: 'Other Projects',
    projectsDeck: 'Additional web platforms, desktop business systems, Telegram products, and Unity projects—filterable by category.',
    showMoreProjects: 'Show More Projects',
    showFewerProjects: 'Show Fewer Projects',
    awardsTitle: 'Awards & Achievements',
    awardsKicker: 'RECOGNITION',
    marsAwardEvent: 'NASA Space Apps Challenge 2026 · Cairo',
    marsAwardResult: 'Cairo Local Winner · Global Nominees',
    marsAwardSummary: 'A 3D browser game where kids restore a Martian outpost by balancing power, water, oxygen, food, and radiation safety.',
    marsAwardPlay: 'Play on desktop',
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
    openCaseStudy: 'View Case Study',
    capabilities: 'TECHNICAL EXPERTISE',
    expertiseTitle: 'Technical Expertise',
    expertiseDeck: 'Core capabilities centered on backend systems, SaaS architecture, and end-to-end product engineering.',
    theRecord: 'The record',
    journeyTitle: 'Career journey',
    contact: 'Contact',
    footerTitle: 'Let’s build dependable systems.',
    footerDeck: 'Open to backend & full-stack software engineering roles and SaaS / business-system engagements.',
    projectNotFound: 'Project not found',
    backToProjects: 'Back to projects',
    openLiveDemo: 'Live Demo',
    watchDemoVideo: 'Watch Demo',
    downloadApk: 'Download Android APK',
    viewSource: 'Source Code',
    noLinks: 'Private codebase — architecture and product breakdown below.',
    metaRole: 'Role',
    metaYear: 'Year',
    metaStatus: 'Status',
    metaCategory: 'Category',
    overviewLabel: 'Project Overview',
    overviewTitle: 'Project Overview',
    previewLabel: 'Product Preview',
    previewTitle: 'Product Preview',
    contributionLabel: 'My Contribution',
    contributionTitle: 'My Contribution',
    problemLabel: 'Business Problem',
    problemTitle: 'Business Problem',
    solutionLabel: 'Engineering Solution',
    solutionTitle: 'Engineering Solution',
    featuresLabel: 'Key Features',
    featuresTitle: 'Key Features',
    architectureLabel: 'System Architecture',
    architectureTitle: 'System Architecture',
    decisionsLabel: 'Engineering Decisions',
    decisionsTitle: 'Engineering Decisions',
    challengesLabel: 'Technical Challenges',
    challengesTitle: 'Technical Challenges',
    stackLabel: 'Technology Stack',
    stackTitle: 'Technology Stack',
    resultsLabel: 'Results & Lessons Learned',
    resultsTitle: 'Results & Lessons Learned',
    resultsSubhead: 'Verified Outcomes',
    lessonsSubhead: 'Engineering Lessons',
    nextProjectLabel: 'Next Project',
    nextProjectTitle: 'Continue Exploring',
    decisionContext: 'Context',
    decisionConstraint: 'Constraint',
    decisionChoice: 'Decision',
    decisionReasoning: 'Reasoning',
    decisionTradeoffs: 'Trade-offs',
    decisionOutcome: 'Outcome',
    challengeDifficulty: 'Why It Was Difficult',
    challengeApproach: 'Approach',
    challengeSolution: 'Solution',
    challengeOutcome: 'Result',
    overviewKicker: '01 · Overview',
    problemKicker: '02 · Context',
    solutionKicker: '03 · Approach',
    roleKicker: '04 · Role',
    roleTitle: 'Role',
    stackKicker: '05 · Stack',
    featuresKicker: '06 · Product',
    artifactsLabel: 'Artifacts',
    screenshotsTitle: 'Screenshots',
    backToAllProjects: 'Back to all projects',
    all: 'All',
    viewImage: 'Fullscreen',
    openInGallery: 'Open in fullscreen gallery',
    closeGallery: 'Close gallery',
    previousImage: 'Previous image',
    nextImage: 'Next image',
    galleryThumbnails: 'Gallery thumbnails',
    imageGallery: 'image gallery',
    swipeHint: 'Swipe or use arrow keys',
    switchLanguage: 'Switch to Arabic',
    telegram: 'Telegram',
    whatsapp: 'WhatsApp',
    linkedin: 'LinkedIn',
    youtube: 'YouTube',
    github: 'GitHub',
  },
  ar: {
    navFeatured: 'أبرز الأعمال',
    navExperience: 'الخبرة',
    navProjects: 'المشاريع',
    navCourses: 'الدورات',
    navCertificates: 'الشهادات',
    navExpertise: 'الخبرات التقنية',
    navJourney: 'المسيرة',
    navAbout: 'نبذة عني',
    navOverview: 'نظرة عامة',
    navPreview: 'معاينة المنتج',
    navContribution: 'دوري ومساهمتي',
    navSolution: 'الحل الهندسي',
    navFeatures: 'المزايا',
    navArchitecture: 'المعمارية',
    navDecisions: 'القرارات الهندسية',
    siteNavigation: 'التنقل في الموقع',
    menu: 'القائمة',
    resume: 'السيرة الذاتية',
    heroKicker: 'مهندس برمجيات متخصص في الباك إند · مصر · عمل عن بُعد',
    heroHeading: 'مهندس برمجيات متخصص في الباك إند باستخدام',
    heroAccent: ' .NET، وواجهات API القابلة للتوسع، ومنصات SaaS متعددة المستأجرين.',
    heroDeck:
      'أحوّل متطلبات الأعمال إلى برمجيات جاهزة للإنتاج، بداية من تصميم قواعد البيانات وتطوير واجهات API وحتى النشر والبنية التحتية.',
    viewWork: 'استعرض أعمالي',
    viewProjects: 'عرض المشاريع',
    downloadResume: 'تحميل السيرة الذاتية',
    selectedWorkKicker: 'أعمال مختارة',
    featuredProjectsTitle: 'المشاريع البارزة',
    featuredProjectsDeck:
      'أنظمة هندسية رئيسية بُنيت من البداية للنهاية — تبرز معمارية SaaS متعددة المستأجرين، ومنصات التعلم الإنتاجية، والذكاء الاصطناعي على الجهاز.',
    myRoleLabel: 'دوري',
    highlightsLabel: 'أبرز النقاط الهندسية',
    techStackLabel: 'التقنيات الأساسية',
    viewCaseStudy: 'عرض دراسة الحالة',
    liveDemo: 'النسخة الحية',
    watchDemo: 'مشاهدة العرض',
    sourceCode: 'الكود المصدري',
    experienceKicker: 'الخبرة المهنية والتعليم',
    experienceTitle: 'الخبرة المهنية',
    experienceDeck:
      'تدريب عملي في تطوير الباك إند والـ Full-Stack بالتوازي مع دراسة علوم الحاسب وبناء أنظمة إنتاجية متكاملة.',
    educationLabel: 'التعليم الأكاديمي',
    careerMilestonesLabel: 'المحطات المهنية',
    theWork: 'مشاريع أخرى',
    projectsTitle: 'مشاريع أخرى',
    projectsDeck: 'منصات ويب إضافية، وأنظمة أعمال لسطح المكتب، وتطبيقات وبوتات تيليجرام، ومشاريع Unity — قابلة للتصفية حسب النوع.',
    showMoreProjects: 'عرض المزيد من المشاريع',
    showFewerProjects: 'عرض مشاريع أقل',
    awardsTitle: 'الجوائز والإنجازات',
    awardsKicker: 'إنجازات وتكريمات',
    marsAwardEvent: 'تحدي ناسا لتطبيقات الفضاء 2026 · القاهرة',
    marsAwardResult: 'فوز محلي في القاهرة · ترشيح للتحكيم العالمي',
    marsAwardSummary: 'لعبة تعليمية ثلاثية الأبعاد يدير فيها الأطفال محطة على المريخ ويوازنون بين الطاقة والمياه والأكسجين والغذاء والحماية من الإشعاع.',
    marsAwardPlay: 'العب على الكمبيوتر',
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
    openCaseStudy: 'عرض دراسة الحالة',
    capabilities: 'الخبرات التقنية',
    expertiseTitle: 'الخبرات التقنية',
    expertiseDeck: 'قدرات هندسية تركز على أنظمة الباك إند، ومعماريات SaaS، وبناء المنتجات البرمجية من البداية للنهاية.',
    theRecord: 'المسيرة',
    journeyTitle: 'رحلتي المهنية',
    contact: 'تواصل',
    footerTitle: 'لنبنِ أنظمة يمكن الاعتماد عليها.',
    footerDeck: 'متاح لفرص هندسة البرمجيات والعمل على منتجات SaaS وأنظمة الأعمال.',
    projectNotFound: 'المشروع غير موجود',
    backToProjects: 'العودة إلى المشاريع',
    openLiveDemo: 'النسخة الحية',
    watchDemoVideo: 'مشاهدة العرض',
    downloadApk: 'تحميل تطبيق أندرويد (APK)',
    viewSource: 'الكود المصدري',
    noLinks: 'مستودع خاص — تفاصيل المعمارية والمنتج موضحة أدناه.',
    metaRole: 'الدور',
    metaYear: 'السنة',
    metaStatus: 'الحالة',
    metaCategory: 'التصنيف',
    overviewLabel: 'نظرة عامة',
    overviewTitle: 'نظرة عامة على المشروع',
    previewLabel: 'معاينة المنتج',
    previewTitle: 'معاينة المنتج',
    contributionLabel: 'مساهمتي الهندسية',
    contributionTitle: 'دوري ومساهمتي',
    problemLabel: 'مشكلة الأعمال',
    problemTitle: 'مشكلة الأعمال',
    solutionLabel: 'الحل الهندسي',
    solutionTitle: 'الحل الهندسي',
    featuresLabel: 'المزايا الرئيسية',
    featuresTitle: 'المزايا الرئيسية',
    architectureLabel: 'معمارية النظام',
    architectureTitle: 'معمارية النظام',
    decisionsLabel: 'القرارات الهندسية',
    decisionsTitle: 'القرارات الهندسية والمفاضلات',
    challengesLabel: 'التحديات التقنية',
    challengesTitle: 'التحديات التقنية',
    stackLabel: 'التقنيات المستخدمة',
    stackTitle: 'التقنيات المستخدمة',
    resultsLabel: 'النتائج والدروس المستفادة',
    resultsTitle: 'النتائج والدروس المستفادة',
    resultsSubhead: 'النتائج الموثقة',
    lessonsSubhead: 'الدروس الهندسية المستفادة',
    nextProjectLabel: 'المشروع التالي',
    nextProjectTitle: 'واصل الاستكشاف',
    decisionContext: 'السياق',
    decisionConstraint: 'القيد / المشكلة',
    decisionChoice: 'القرار',
    decisionReasoning: 'التبرير الهندسي',
    decisionTradeoffs: 'المفاضلات',
    decisionOutcome: 'النتيجة',
    challengeDifficulty: 'لماذا كان صعبًا',
    challengeApproach: 'المنهجية',
    challengeSolution: 'الحل',
    challengeOutcome: 'النتيجة',
    overviewKicker: '01 · نظرة عامة',
    problemKicker: '02 · السياق',
    solutionKicker: '03 · المنهج',
    roleKicker: '04 · دوري',
    roleTitle: 'دوري',
    stackKicker: '05 · التقنيات',
    featuresKicker: '06 · المنتج',
    artifactsLabel: 'لقطات المشروع',
    screenshotsTitle: 'لقطات الشاشة',
    backToAllProjects: 'العودة إلى كل المشاريع',
    all: 'الكل',
    viewImage: 'ملء الشاشة',
    openInGallery: 'فتح في المعرض بملء الشاشة',
    closeGallery: 'إغلاق المعرض',
    previousImage: 'الصورة السابقة',
    nextImage: 'الصورة التالية',
    galleryThumbnails: 'صور المعرض المصغرة',
    imageGallery: 'معرض الصور',
    swipeHint: 'اسحب أو استخدم الأسهم للتنقل',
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
  'Unity Games': 'ألعاب Unity',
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
    { title: 'أنظمة الأعمال', detail: 'مخزون، وأتمتة، وأدوات إدارة، وتكاملات تدعم العمليات الفعلية.' },
    { title: 'تطبيقات الويب', detail: 'منتجات متكاملة من الواجهة إلى الباك إند، بداية من تصميم البيانات وحتى الإطلاق.' },
    { title: 'أنظمة سطح المكتب', detail: 'برمجيات أعمال مؤسسية باستخدام WinForms ومعمارية ثلاثية الطبقات.' },
    { title: 'تطبيقات تيليجرام المصغرة', detail: 'تجارب منتجات تعمل داخل المحادثة بإحساس قريب من التطبيقات الأصلية.' },
    { title: 'بوتات تيليجرام', detail: 'أتمتة، وإشراف نصي عربي، وخدمات محادثية.' },
    { title: 'ألعاب Unity', detail: 'برمجة أنظمة اللعب، ومعماريات أحداث باستخدام ScriptableObject، وميكانيكيات تفاعلية.' },
  ]
}

export function getLocalizedExperience(language: Language): ExperienceItem[] {
  if (language === 'en') return experience
  return [
    {
      id: 'depi-dotnet',
      role: 'متدرب تطوير ويب Full Stack بـ .NET',
      organization: 'مبادرة رواد مصر الرقمية (DEPI)',
      location: 'مصر · هجين',
      period: 'أكتوبر 2024 – مايو 2025',
      summary:
        'إتمام برنامج تدريبي مكثف لمدة 6 أشهر في تطوير Full-Stack باستخدام ASP.NET Core Web API وEntity Framework Core وSQL Server والعمل الجماعي.',
      highlights: [
        'تصميم وبناء خدمات RESTful APIs ومخططات قواعد بيانات باستخدام ASP.NET Core وEF Core وSQL Server.',
        'قيادة معمارية الباك إند وتنسيق الفريق في مشروع EventHub لحجز الفعاليات بمصادقة JWT وصلاحيات RBAC والتحقق عبر QR.',
        'التعاون عبر Git وGitHub مع تقسيم منظم للمهام ومراجعة الكود.',
        'الحصول على شهادة Full Stack .NET Web Developer من وزارة الاتصالات وتكنولوجيا المعلومات (MCIT).',
      ],
      technologies: ['C#', 'ASP.NET Core', 'Web API', 'EF Core', 'SQL Server', 'JWT', 'Git'],
    },
    {
      id: 'mansoura-dtc',
      role: 'متدرب تطوير ويب Full Stack',
      organization: 'جامعة المنصورة (DTC)',
      location: 'المنصورة، مصر · هجين',
      period: 'يونيو 2024 – أكتوبر 2024',
      summary:
        'بناء وحدات CRUD وواجهات RESTful APIs وتطبيقات ويب متكاملة تربط قواعد البيانات العلائقية بواجهات أمامية حديثة.',
      highlights: [
        'تطوير وحدات CRUD وقواعد التحقق ونقاط نهاية RESTful API باستخدام Laravel وMySQL.',
        'تطبيق بنية MVC وتكامل الواجهة الأمامية (React) مع الباك إند.',
      ],
      technologies: ['Laravel', 'MySQL', 'REST APIs', 'MVC', 'React'],
    },
  ]
}

export function getLocalizedEducation(language: Language): EducationItem {
  if (language === 'en') return education
  return {
    degree: 'بكالوريوس علوم الحاسب (قيد الدراسة)',
    institution: 'أكاديمية MET',
    location: 'المنصورة، مصر',
    period: 'التخرج المتوقع: 2027',
    details: [
      'المقررات الأساسية: الخوارزميات، هياكل البيانات، البرمجة كائنية التوجه (OOP)، ونظم قواعد البيانات.',
      'مشاركة المعرفة التقنية من خلال مجموعات الدراسة ونشر دورات منظمة في علوم الحاسب والذكاء الاصطناعي على يوتيوب.',
    ],
  }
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
  productType?: string
  status?: string
  roleShort?: string
  highlights?: string[]
  previewBlueprint?: ProjectPreviewBlueprint
  summary: string
  detail: {
    overview: string
    problem: string
    solution: string
    role: string
    architecture: string[]
    challenges: string[]
    features?: string[]
    contributions?: ContributionGroup[]
    featureGroups?: FeatureGroup[]
    architectureDiagram?: ArchitectureDiagramData
    decisions?: EngineeringDecision[]
    structuredChallenges?: TechnicalChallenge[]
    resultsAndLessons?: ResultsAndLessons
  }
}

const projectArabic: Record<string, ProjectTranslation> = {
  taqyeem: {
    title: 'تقييم',
    productType: 'منصة SaaS متعددة المستأجرين للتقييم والاختبارات',
    status: 'نظام متكامل جاهز للإنتاج',
    roleShort: 'مهندس منتج وFull-Stack',
    highlights: [
      'معمارية متعددة المستأجرين وعزل صارم للبيانات',
      'اختبارات محمية على أندرويد (Flutter + FLAG_SECURE)',
      'إشعارات فورية عبر SignalR',
      'خادم Teacher MCP لتسريع عمل المعلم بالذكاء الاصطناعي',
      'نسخ احتياطي مستمر لقاعدة البيانات عبر pgBackRest إلى S3',
    ],
    previewBlueprint: {
      eyebrow: 'طوبولوجيا النظام الموثقة',
      title: 'منصة تقييم متعددة المستأجرين',
      subtitle: 'مساحة ويب · تطبيق أندرويد محمي · خادم Teacher MCP',
      layers: [
        {
          label: 'العملاء والواجهات',
          items: ['Angular 22 RTL', 'تطبيق Flutter لأندرويد', 'بوابة ولي الأمر (/parent)', 'عملاء الذكاء الاصطناعي (MCP)'],
        },
        {
          label: 'نواة التطبيق (.NET 10)',
          items: ['عزل المستأجرين والمصادقة', 'بنوك الأسئلة والمعادلات', 'دورة حياة الاختبار والتصحيح', 'مركز SignalR الفوري'],
        },
        {
          label: 'البيانات والتشغيل',
          items: ['PostgreSQL + فهرس جلسات فريد', 'Caddy HTTPS تلقائي', 'Docker Compose', 'pgBackRest WAL → S3'],
        },
      ],
      footerMeta: ['ASP.NET Core 10', 'PostgreSQL', 'Streamable HTTP MCP', 'FLAG_SECURE'],
    },
    summary:
      'منصة اختبارات وتقييم تعليمي عربية متعددة المستأجرين، تمكّن المعلمين من إدارة بنوك الأسئلة ونشر الاختبارات ومتابعة أداء الطلاب وتقديم اختبارات محمية على أندرويد.',
    detail: {
      overview:
        'تقييم منصة SaaS عربية متكاملة ومتعددة المستأجرين لإدارة الاختبارات التعليمية، تخدم المعلمين والطلاب وأولياء الأمور ومديري المنصة. تجمع بين بناء بنوك الأسئلة وإدارة دورة حياة الاختبار والتصحيح والتحليلات التلقائية، وتدريب الطالب على أخطائه، وربط أدوات الذكاء الاصطناعي عبر خادم Teacher MCP بصلاحيات محددة، وتطبيق أندرويد مخصص للاختبارات المحمية.',
      problem:
        'يحتاج المعلمون في الاختبارات العربية إلى أدوات مترابطة لكتابة المعادلات الرياضية والكيميائية، وتنظيم بنوك الأسئلة حسب الصفوف، وتوزيع اختبارات موقوتة، ومشاركة التقدم مع أولياء الأمور، وتقليل تصوير الشاشة على الهاتف — مع ضمان عزل تام بين مساحة كل معلم.',
      solution:
        'باك إند متعدد المستأجرين بـ ASP.NET Core 10 وPostgreSQL مع واجهة Angular 22 وإشعارات فورية عبر SignalR، وخادم Streamable HTTP MCP بدون حالة لتسريع عمل المعلم بالذكاء الاصطناعي، وتطبيق Flutter مرافق لأندرويد يعتمد على تذاكر انتقال مشفرة قصيرة العمر وFLAG_SECURE للاختبارات المحمية — مع نشر إنتاجي بـ Docker Compose خلف Caddy ونسخ احتياطي مستمر عبر pgBackRest إلى S3.',
      role:
        'مهندس منتج وFull-Stack: صممت وبنيت معمارية الباك إند متعددة المستأجرين بـ .NET 10، ومخطط قاعدة بيانات PostgreSQL، وأنظمة المصادقة والتفويض، وخادم Teacher MCP، وواجهة Angular 22 العربية، وتطبيق Flutter للأندرويد، وبنية النشر الإنتاجية.',
      contributions: [
        {
          area: 'هندسة الباك إند والمعمارية',
          items: [
            'تصميم وبناء ASP.NET Core 10 API متعددة المستأجرين تعزل تدفقات مديري المنصة والمعلمين والطلاب وأولياء الأمور.',
            'تنفيذ ثلاث واجهات مصادقة منفصلة: جلسات Web JWT، ورموز Teacher MCP Bearer قابلة للإلغاء، وجلسات MobileExam المعزولة.',
            'بناء خادم Streamable HTTP MCP بدون حالة لتمكين أدوات الذكاء الاصطناعي من إدارة الأسئلة والاختبارات ضمن صلاحيات المعلم.',
            'إضافة الإشعارات الفورية وإعلانات المنصة عبر SignalR.',
          ],
        },
        {
          area: 'تصميم قاعدة البيانات والموثوقية',
          items: [
            'تصميم مخطط PostgreSQL لبنوك الأسئلة والمجلدات والوسوم والاختبارات المنشورة والمحاولات وأكواد استعلام ولي الأمر.',
            'ضمان جلسة اختبار محمية نشطة واحدة بأمان ضد التزامن عبر فهرس فريد مصفى وتذاكر SHA-256 صالحة لـ 60 ثانية.',
            'إعداد أرشفة WAL مستمرة واستعادة لقاعدة PostgreSQL على S3 عبر pgBackRest.',
          ],
        },
        {
          area: 'تطوير الويب والموبايل',
          items: [
            'بناء واجهة Angular 22 عربية RTL مع نظام Design Tokens موحد وتحرير معادلات MathLive وKaTeX وmhchem ثنائي الاتجاه.',
            'تطوير تطبيق Flutter للأندرويد للاختبارات المحمية بربط HTTPS App Links وQR وFLAG_SECURE.',
          ],
        },
        {
          area: 'البنية التحتية والتحقق',
          items: [
            'تجهيز نشر Docker Compose بحاويات غير جذرية وشبكة داخلية لقاعدة البيانات وخادم Caddy بـ HTTPS تلقائي.',
            'إضافة اختبارات Playwright البصرية والشاملة للتدفقات الأساسية.',
          ],
        },
      ],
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
      featureGroups: [
        {
          group: 'تعدد المستأجرين وبنوك الأسئلة',
          items: [
            'مساحات عمل للمعلمين مع تسجيل ذاتي وفترة تجريبية وإدارة كاملة من مديري المنصة.',
            'بنوك أسئلة مرتبطة بالصفوف ومجلدات ووسوم ومستويات صعوبة واستيراد CSV وتوليد اختبارات بالتصفية.',
            'تحرير وعرض المعادلات الرياضية والكيميائية بـ MathLive وKaTeX وLaTeX وmhchem.',
          ],
        },
        {
          group: 'دورة حياة الاختبار والتحليلات',
          items: [
            'جدولة، مؤقت يفرضه الخادم، خلط الأسئلة والخيارات، سياسات إظهار النتائج، والمشاركة عبر رابط أو كود أو QR.',
            'تصحيح تلقائي، وتحليلات دقة الأسئلة، وتصدير CSV متوافق مع Excel، ووضع تدريب الطالب على أخطائه.',
            'بوابة ولي الأمر (/parent) بأكواد استعلام قابلة للتدوير تحترم سياسات إعلان الدرجات.',
          ],
        },
        {
          group: 'الاختبارات المحمية وتكامل الذكاء الاصطناعي',
          items: [
            'تطبيق Flutter للأندرويد بـ FLAG_SECURE وApp Links وQR وتذاكر استخدام واحد صالحة لـ 60 ثانية.',
            'خادم Streamable HTTP Teacher MCP برموز Bearer قابلة للإلغاء لتسريع عمل المعلم.',
            'إشعارات فورية عبر SignalR وإعلانات على مستوى المنصة.',
          ],
        },
      ],
      architecture: [
        'واجهة ASP.NET Core 10 API متعددة المستأجرين بعزل كامل للأدوار والمستأجرين عبر مديري المنصة والمعلمين والطلاب وأولياء الأمور',
        'تطبيق Angular 22 عربي RTL مع نظام Design Tokens موحد ومحرر معادلات KaTeX/MathLive وعميل SignalR',
        'نقطة نهاية Streamable HTTP MCP بدون حالة ومحمية برموز Bearer مخصصة وقابلة للإلغاء للمعلم',
        'تطبيق Flutter لأندرويد يعتمد على HTTPS App Links وQR وتذاكر استخدام واحد وفهرس فريد للجلسات النشطة في PostgreSQL',
        'نشر Docker Compose إنتاجي خلف Caddy بـ HTTPS تلقائي مع أرشفة WAL مستمرة لـ PostgreSQL على S3 عبر pgBackRest',
      ],
      architectureDiagram: {
        summary:
          'أربع واجهات دخول تتصل بواجهة ASP.NET Core 10 API متعددة المستأجرين خلف Caddy، مدعومة بقاعدة PostgreSQL وأرشفة WAL مستمرة إلى S3.',
        layers: [
          {
            label: 'واجهات العملاء',
            nodes: [
              { name: 'تطبيق الويب Angular 22', detail: 'واجهة عربية RTL، محرر KaTeX/MathLive، وصندوق إشعارات SignalR', badge: 'ويب' },
              { name: 'تطبيق Flutter لأندرويد', detail: 'وضع الاختبار المحمي، FLAG_SECURE، App Links والانتقال عبر QR', badge: 'موبايل' },
              { name: 'عملاء Teacher MCP', detail: 'أتمتة مهام المعلم عبر Streamable HTTP MCP بدون حالة', badge: 'MCP' },
            ],
          },
          {
            label: 'البوابة ونواة الـ API',
            nodes: [
              { name: 'Caddy Reverse Proxy', detail: 'شهادات HTTPS تلقائية وتوجيه للخدمات داخل الحاويات', badge: 'حافة' },
              { name: 'ASP.NET Core 10 API', detail: 'عزل المستأجرين، مصادقة Web JWT وMCP وMobileExam، ومنطق الاختبارات', badge: 'باك إند' },
              { name: 'SignalR Hub', detail: 'إشعارات فورية وإعلانات مجدولة للمنصة', badge: 'فوري' },
            ],
          },
          {
            label: 'التخزين والاستعادة',
            nodes: [
              { name: 'PostgreSQL', detail: 'قاعدة بيانات علائقية معزولة بالمستأجر وفهرس فريد للجلسات المحمية النشطة', badge: 'بيانات' },
              { name: 'pgBackRest → S3', detail: 'أرشفة WAL مستمرة ونسخ احتياطي تلقائي للاستعادة', badge: 'استعادة' },
            ],
          },
        ],
      },
      decisions: [
        {
          title: 'فصل أنظمة المصادقة بين الويب وTeacher MCP والاختبارات المحمية',
          context: 'تخدم المنصة عمل المعلم على الويب، وأدوات الذكاء الاصطناعي عبر MCP، وجلسات الاختبار المحمية على أندرويد.',
          constraint: 'إعادة استخدام رموز Web JWT لكل القنوات يزيد نطاق الخطر ويعقّد إلغاء الصلاحيات.',
          decision: 'فصل المصادقة إلى Web JWT ورموز Teacher MCP Bearer قابلة للإلغاء وجلسات MobileExam معزولة تُستبدل بتذاكر SHA-256 صالحة لـ 60 ثانية.',
          reasoning: 'يحصل كل عميل على أقل صلاحيات ومدة زمنية لازمة، ويمكن للمعلم إلغاء رمز الذكاء الاصطناعي دون إنهاء جلسته.',
          tradeoffs: 'يتطلب إدارة عدة مخططات مصادقة وسياسات تفويض واضحة داخل ASP.NET Core.',
          outcome: 'حدود واضحة ومستقلة للمستأجرين والأدوار عبر كل القنوات.',
        },
        {
          title: 'فرض جلسة اختبار محمية واحدة على مستوى قاعدة البيانات',
          context: 'ينتقل الطالب من الويب أو QR إلى تطبيق Flutter لأندرويد لأداء الاختبار المحمي.',
          constraint: 'طلبات الاستبدال المتزامنة أو انقطاع الشبكة قد تسبب جلسات مكررة أو فقدان إجابات.',
          decision: 'الجمع بين تذاكر انتقال أحادية الاستخدام وفهرس فريد مصفى في PostgreSQL للجلسات النشطة مع إبقاء الموعد النهائي بيد الخادم.',
          reasoning: 'فرض التفرد داخل قاعدة البيانات يمنع حالات التزامن التي لا تكشفها الفحوصات في الذاكرة.',
          tradeoffs: 'تتطلب تدفقات الاستعادة معالجة صريحة لحالات التعارض واستئناف المحاولة السارية.',
        },
        {
          title: 'خادم Streamable HTTP MCP بدون حالة لمهام المعلم',
          context: 'يقضي المعلمون وقتًا طويلًا في إعداد الأسئلة وتنظيم البنوك ومراجعة تحليلات الاختبارات.',
          constraint: 'توفير تكامل ذكاء اصطناعي دون الارتباط بمزود واحد أو الاحتفاظ بجلسات ثابتة على الخادم.',
          decision: 'توفير نقطة نهاية Streamable HTTP MCP بدون حالة محمية برموز Bearer مخصصة للمعلم.',
          reasoning: 'الطبيعة عديمة الحالة تناسب الحاويات وتسمح لأي عميل MCP متوافق بالعمل داخل حدود مستأجر المعلم فقط.',
          tradeoffs: 'يتطلب التحقق من نطاق المستأجر والصلاحيات في كل استدعاء أداة.',
        },
        {
          title: 'أرشفة WAL مستمرة لقاعدة PostgreSQL عبر pgBackRest إلى S3',
          context: 'بنوك الأسئلة والاختبارات المنشورة وسجلات درجات الطلاب بيانات أساسية لا تكفي معها النسخ اليدوية.',
          constraint: 'الحاجة لاستعادة موثوقة ومؤتمتة ضمن نشر Docker Compose دون تعقيد تشغيلي مفرط.',
          decision: 'دمج pgBackRest بأرشفة WAL مستمرة إلى S3 مع حاويات غير جذرية وشبكة داخلية لقاعدة البيانات.',
          reasoning: 'تقلل أرشفة WAL نافذة فقدان البيانات المحتملة وتبقي النسخ الاحتياطية خارج الخادم.',
          tradeoffs: 'تضيف إعداد النسخ وإدارة المفاتيح واختبار الاستعادة كمسؤولية تشغيلية مستمرة.',
        },
      ],
      structuredChallenges: [
        {
          title: 'عزل المستأجرين والصلاحيات عبر عدة أسطح مصادقة',
          difficulty: 'يجب أن تبقى حدود المستأجر والأدوار صارمة عبر أربعة أدوار وثلاث آليات مصادقة مختلفة.',
          approach: 'توحيد استخراج سياق المستأجر وتطبيق سياسات تفويض محددة لكل مجموعة نقاط نهاية.',
          solution: 'فرض فحوصات المستأجر والدور عبر تدفقات الإدارة والمعلم والطالب وولي الأمر، بما يشمل أكواد الاستعلام القابلة للتدوير.',
          outcome: 'عزل ثابت ومتسق عبر الويب وبوابة ولي الأمر وأدوات MCP وتطبيق الموبايل.',
        },
        {
          title: 'استبدال تذاكر الاختبار المحمي واستعادة الجلسة بأمان ضد التزامن',
          difficulty: 'الانتقال من المتصفح إلى تطبيق أندرويد على شبكات غير مستقرة قد يعرض الجلسة للتكرار أو فقدان الإجابات.',
          approach: 'اعتماد الخادم وPostgreSQL كمصدر الحقيقة الوحيد للمواعيد النهائية وحالة الجلسة.',
          solution: 'الجمع بين تذاكر SHA-256 صالحة لـ 60 ثانية وفهرس فريد مصفى في PostgreSQL وحفظ تدريجي للإجابات.',
          outcome: 'انتقال آمن ضد التزامن مع الحفاظ على إجابات الطالب والموعد النهائي.',
        },
        {
          title: 'تناسق واجهة RTL العربية مع المعادلات العلمية LTR',
          difficulty: 'تُقرأ معادلات LaTeX وmhchem من اليسار لليمين داخل نص عربي RTL مما يربك المحاذاة والمؤشر.',
          approach: 'عزل مناطق تحرير وعرض المعادلات باتجاه صريح وتوحيد Design Tokens.',
          solution: 'دمج MathLive وKaTeX وmhchem في واجهة Angular 22 مع التحقق البصري عبر Playwright.',
          outcome: 'تجربة واضحة للمعلمين والطلاب في تحرير وعرض الاختبارات العلمية بالعربية.',
        },
      ],
      challenges: [
        'فرض عزل صارم للمستأجرين والصلاحيات عبر رموز JWT للويب ورموز Teacher MCP وجلسات MobileExam المنفصلة',
        'تصميم استبدال تذاكر الاختبار المحمي واستعادة الجلسة بأمان ضد التزامن دون فقدان إجابات الطالب أو الموعد النهائي على الخادم',
        'دعم تجربة RTL عربية متقنة جنبًا إلى جنب مع المعادلات الرياضية والكيميائية (LTR) عبر KaTeX وMathLive',
        'تأمين بيئة الإنتاج بحاويات غير جذرية وشبكة داخلية لقاعدة البيانات ونسخ احتياطي تلقائي بـ pgBackRest واختبارات Playwright',
      ],
      resultsAndLessons: {
        results: [
          'إنجاز منصة تقييم متعددة المستأجرين تجمع ويب Angular 22 وباك إند ASP.NET Core 10 وتطبيق Flutter لأندرويد وخادم Streamable HTTP MCP.',
          'تأمين النشر بحاويات Docker غير جذرية وCaddy HTTPS تلقائي وشبكة داخلية لقاعدة البيانات وpgBackRest على S3 واختبارات Playwright.',
        ],
        lessons: [
          'فصل مخططات المصادقة لكل نوع عميل يجعل حدود الأمان أوضح وأسهل للمراجعة عند إضافة قنوات جديدة مثل MCP أو الموبايل.',
          'فرض القيود الحرجة — مثل الجلسة النشطة الواحدة — داخل PostgreSQL يزيل فئات كاملة من أخطاء التزامن.',
        ],
      },
    },
  },
  nabra: {
    title: 'نبرة',
    productType: 'تطبيق أندرويد للذكاء الاصطناعي بدون إنترنت',
    status: 'مفتوح المصدر · APK يعمل دون إنترنت',
    roleShort: 'مهندس تعلم آلي وتطبيقات موبايل',
    highlights: [
      'استدلال محلي 100% على الجهاز دون أي إذن للإنترنت',
      'دمج CAM++ (75%) وResNet34 (25%) للتعرف على 31 قارئًا',
      'نموذج INT8 Conformer-CTC للقرآن (34.41 MiB) عبر Sherpa ONNX',
      'تطبيع حتمي ومحاذاة Smith-Waterman أمام المصحف العثماني',
      'تنسيق متتابع داخل Dart Isolates للحفاظ على سلاسة الهاتف',
    ],
    previewBlueprint: {
      eyebrow: 'مسار الاستدلال المحلي الموثق',
      title: 'ذكاء اصطناعي قرآني ثنائي المحرك بدون إنترنت',
      subtitle: 'تنفيذ محلي 100% · بدون خادم سحابي · Flutter وKotlin',
      layers: [
        {
          label: 'التقاط الصوت وفك الترميز الأصلي (Kotlin)',
          items: ['تسجيل ميكروفون 10 ثوانٍ', 'استيراد صوت وفيديو', 'Android Share Sheet', 'فك ترميز 16 kHz Mono PCM'],
        },
        {
          label: 'المحرك الأول — التعرّف على القارئ (Dart Isolate)',
          items: ['3D-Speaker CAM++ (75%)', 'WeSpeaker ResNet34 (25%)', 'دمج موزون 768 بُعدًا', 'Float16 OvR RBF-SVM (QSVM v3)'],
        },
        {
          label: 'المحرك الثاني — محاذاة الآيات (Dart Isolate)',
          items: ['INT8 Conformer-CTC (34.41 MiB)', 'فهرس معكوس n-gram', 'محاذاة Smith-Waterman', 'المصحف العثماني (6,236 آية)'],
        },
      ],
      footerMeta: ['دقة 89.83% (31 قارئًا)', '87.88% Macro-F1', 'Sherpa ONNX CPU', '114 سورة'],
    },
    summary:
      'تطبيق أندرويد يعمل بدون إنترنت بالكامل للتعرّف على قارئ القرآن الكريم والسورة والآيات المتلوة محليًا على الجهاز عبر تضمينات المتحدثين والتعرف الصوتي INT8 ومحاذاة المصحف.',
    detail: {
      overview:
        'نبرة هو مشروع تعلم آلي تطبيقي وتطبيق أندرويد عربي يعمل بالكامل دون إنترنت للإجابة عن سؤال بسيط: من هو القارئ، وما السورة والآيات التي يتلوها؟ يجمع التطبيق بين تضمينات المتحدثين المدربة مسبقًا، وتعلم الآلة الكلاسيكي، والتعرف الصوتي المخصص للقرآن، ومحاذاة السلاسل النصية على الجهاز مباشرة دون الحاجة إلى خادم أو اتصال بالإنترنت.',
      problem:
        'تحديد قارئ القرآن والمقطع المتلو بدقة من تسجيلات قصيرة بالميكروفون أو مقاطع وسائط مشتركة يعتمد عادةً على خدمات سحابية، ويواجه صعوبة مع الآيات الجزئية أو المكررة، كما يخاطر بعرض مخرجات التعرف الصوتي الخام بدلًا من النص القرآني الصحيح.',
      solution:
        'معمارية استدلال ثنائية تعمل محليًا وبشكل متتابع داخل Dart Isolates في الخلفية عبر Sherpa ONNX: دمج موزون ومطبّع L2 لتضمينات CAM++ (75%) وResNet34 (25%) مع مصنف OvR RBF-SVM مصدّر بصيغة QSVM v3 مدمجة (float16)، إلى جانب نموذج Conformer-CTC INT8 للتعرف الصوتي القرآني وفهرس معكوس ومحاذاة Smith-Waterman أمام المصحف العثماني الموثق.',
      role:
        'مهندس تعلم آلي وتطبيقات موبايل: بنيت خط تدريب وتقييم التعرف على القراء بـ Python، وصدّرت مصنف SVM المدمج ليعمل مباشرة بـ Dart، وقارنت بين نماذج Tiny وSmall INT8 للتعرف على القرآن، وصممت محرك التطبيع ومحاذاة Smith-Waterman، وطورت تطبيق Flutter وKotlin العربي بالكامل بدون إنترنت.',
      contributions: [
        {
          area: 'هندسة الذكاء الاصطناعي وتعلم الآلة',
          items: [
            'بناء خط تدريب وتقييم Python لـ 31 قارئًا مع إزالة التكرارات وتنقية الملفات الخاطئة ومحاكاة الميكروفون والصدى.',
            'تصميم دمج موزون بـ 768 بُعدًا بين CAM++ (75%) وResNet34 (25%) ومصنف OvR RBF-SVM بدقة 89.83% وMacro-F1 بنسبة 87.88% مع رفض القراء غير المعروفين.',
            'تصدير مصنف scikit-learn OvR RBF-SVM إلى صيغة ثنائية float16 QSVM v3 وتنفيذ حسابه مباشرة بلغة Dart.',
            'مقارنة نماذج Tiny وSmall INT8 Conformer-CTC للقرآن (34.41 MiB) لتشغيلها محليًا على المعالج عبر Sherpa ONNX.',
          ],
        },
        {
          area: 'الخوارزميات ومحاذاة النص القرآني',
          items: [
            'تصميم تطبيع حتمي للنص القرآني، وفهرس معكوس للكلمات والثنائيات والثلاثيات، ومحاذاة Smith-Waterman عبر 114 سورة (6,236 آية).',
            'التعامل مع الآيات الجزئية ونطاقات الآيات والبسملة والمقاطع المكررة ورفض المقاطع غير القرآنية دون عرض نص ASR الخام.',
          ],
        },
        {
          area: 'تطوير الموبايل (Flutter وKotlin)',
          items: [
            'تنفيذ فك ترميز صوتي أصلي بـ Kotlin لتحويل الميكروفون والصوت والفيديو والوسائط المشتركة إلى 16 kHz mono PCM.',
            'تنسيق التشغيل المتتابع داخل Dart Isolates لتقليل التنافس على المعالج والذاكرة والحفاظ على استجابة الواجهة العربية RTL.',
          ],
        },
      ],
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
      featureGroups: [
        {
          group: 'التعرّف على القارئ بدون إنترنت',
          items: [
            'تشغيل محلي 100% على الجهاز دون أي إذن للإنترنت أو خادم سحابي.',
            'التعرف على 31 قارئًا (دقة 89.83% وMacro-F1 بنسبة 87.88%) مع عتبة رفض للقراء غير المسجلين.',
          ],
        },
        {
          group: 'تحديد السورة والآيات',
          items: [
            'مطابقة الآيات الجزئية ونطاقات الآيات المتتالية عبر 114 سورة (6,236 آية).',
            'عرض النص العثماني الموثق بدلًا من مخرجات ASR الخام، مع توضيح المقاطع المكررة دون تخمين خاطئ.',
          ],
        },
        {
          group: 'تجربة الهاتف والتقاط الوسائط',
          items: [
            'تسجيل 10 ثوانٍ بالميكروفون، واستيراد الصوت والفيديو، والمشاركة عبر Android Share Sheet.',
            'سجل محلي للنتائج السابقة وواجهة عربية RTL بخطي Cairo وAmiri ووضعين فاتح وداكن.',
          ],
        },
      ],
      architecture: [
        'فك ترميز صوتي أصلي على أندرويد لتحويل تسجيلات الميكروفون والصوت والفيديو والوسائط المشتركة إلى 16 kHz mono PCM',
        'محرك القارئ: دمج موزون بـ 768 بُعدًا من 3D-Speaker CAM++ (75%) وWeSpeaker ResNet34 (25%) وتصنيفه عبر OvR RBF-SVM بصيغة float16 في Dart مع عتبة رفض',
        'محرك المقاطع القرآنية: نموذج INT8 Conformer-CTC للتعرف الصوتي القرآني (34.41 MiB) يعمل عبر Sherpa ONNX على المعالج',
        'تطبيع حتمي للنص القرآني، وفهرس معكوس للكلمات والثنائيات والثلاثيات، ومحاذاة محلية بخوارزمية Smith-Waterman',
        'تنسيق متتابع داخل Dart Isolates في الخلفية لدمج نتائج المحركين المستقلين في واجهة موحدة وسجل محلي',
      ],
      architectureDiagram: {
        summary:
          'يقوم فك الترميز الأصلي في Kotlin بتمرير صوت 16 kHz mono PCM إلى محركين متتابعين داخل Dart Isolates لتشغيل Sherpa ONNX وتصنيف SVM ومحاذاة المصحف العثماني.',
        layers: [
          {
            label: 'إدخال الصوت وفك الترميز (Kotlin)',
            nodes: [
              { name: 'مصادر الصوت', detail: 'ميكروفون 10 ثوانٍ، ملفات صوت/فيديو، وAndroid Share Sheet', badge: 'إدخال' },
              { name: 'محول PCM أصلي', detail: 'تحويل كل الوسائط محليًا إلى 16 kHz mono PCM', badge: 'Kotlin' },
            ],
          },
          {
            label: 'استدلال متتابع في الخلفية (Dart Isolates)',
            nodes: [
              { name: 'محرك القارئ', detail: 'دمج CAM++ (75%) وResNet34 (25%) ثم تصنيف float16 OvR RBF-SVM بـ Dart', badge: 'Isolate 1' },
              { name: 'محرك التفريغ القرآني', detail: 'نموذج INT8 Conformer-CTC بحجم 34.41 MiB عبر Sherpa ONNX', badge: 'Isolate 2' },
            ],
          },
          {
            label: 'التحقق والعرض المحلي',
            nodes: [
              { name: 'محرك المحاذاة النصية', detail: 'تطبيع حتمي، فهرس n-gram، ومحاذاة Smith-Waterman أمام 6,236 آية', badge: 'المصحف' },
              { name: 'واجهة Flutter والسجل', detail: 'دمج القارئ والنص العثماني الموثق مع سجل محلي فوري', badge: 'تطبيق' },
            ],
          },
        ],
      },
      decisions: [
        {
          title: 'استدلال محلي 100% بدون إنترنت بدلًا من الخدمات السحابية',
          context: 'يحتاج المستخدم للتعرف على التلاوة من مقطع قصير أو ميكروفون دون الاعتماد على اتصال بالإنترنت أو خوادم.',
          constraint: 'ذاكرة ومعالج الهاتف محدودان مقارنة بالخوادم ويجب إبقاء حجم التطبيق عمليًا.',
          decision: 'تشغيل استخراج تضمينات المتحدثين والتعرف الصوتي INT8 Conformer-CTC محليًا عبر Sherpa ONNX بدون إذن إنترنت.',
          reasoning: 'يلغي زمن الاستجابة الشبكي وتكاليف السحابة ويضمن خصوصية كاملة وعملًا دائمًا بدون اتصال.',
          tradeoffs: 'يتطلب تكميم INT8 وتصديرًا مضغوطًا وتنفيذًا متتابعًا لتجنب استهلاك الذاكرة القصوى.',
          outcome: 'تطبيق أندرويد مستقل بالكامل يعمل دون اتصال.',
        },
        {
          title: 'تصدير ثنائي مضغوط QSVM v3 بـ float16 مع حساب أصلي في Dart',
          context: 'دُرّب مصنف OvR RBF-SVM على تضمينات مدمجة بـ 768 بُعدًا باستخدام scikit-learn في Python.',
          constraint: 'تضمين بيئة Python داخل تطبيق أندرويد غير عملي، وأوزان float32 تزيد الحجم.',
          decision: 'تصدير المصنف إلى صيغة ثنائية مدمجة QSVM v3 بـ float16 وكتابة محرك RBF مباشرة بـ Dart.',
          reasoning: 'يزيل الاعتماد على Python ويبقي حجم متجهات الدعم صغيرًا وسريع الحساب على الجهاز.',
          tradeoffs: 'يتطلب صيانة صيغة ثنائية مخصصة والتحقق من تطابق النتائج الرقمية بين Python وDart.',
          outcome: 'دقة 89.83% وMacro-F1 بنسبة 87.88% عبر 31 قارئًا محليًا على الجهاز.',
        },
        {
          title: 'محاذاة مخرجات ASR أمام النص القرآني العثماني الموثق',
          context: 'تنتج نماذج التعرف الصوتي أخطاء إملائية أو صوتية طفيفة خاصة في التسجيلات المحيطة.',
          constraint: 'عرض مخرجات ASR الخام للقرآن الكريم غير مقبول لأن أي خطأ حرفي يخل بصحة الآية.',
          decision: 'تمرير النص المفرّغ عبر تطبيع حتمي وفهرس n-gram ومحاذاة Smith-Waterman لاسترجاع النص العثماني الموثق.',
          reasoning: 'يضمن عرض نص قرآني موثق دائمًا مع التسامح مع الآيات الجزئية والبسملة وضوضاء ASR.',
          tradeoffs: 'العبارات المكررة في أكثر من سورة تبقى ملتبسة ويجب عرضها بوضوح دون فرض موضع واحد.',
        },
      ],
      structuredChallenges: [
        {
          title: 'تقليل التنافس على المعالج واستهلاك الذاكرة القصوى على الهاتف',
          difficulty: 'تشغيل نموذجي تضمين المتحدث ونموذج Conformer-CTC معًا يسبب بطء الواجهة وارتفاع استهلاك الذاكرة.',
          approach: 'فصل المحركين وإبعادهما تمامًا عن خيط الواجهة الرئيسي.',
          solution: 'تنسيق تشغيل محرك القارئ ثم محرك الآيات بالتتابع داخل Dart Isolates في الخلفية.',
          outcome: 'واجهة سلسة أثناء الاستدلال واستهلاك ذاكرة منضبط على أجهزة أندرويد.',
        },
        {
          title: 'التعامل مع الآيات الجزئية وأخطاء التفريغ والعبارات المكررة',
          difficulty: 'التسجيلات القصيرة قد تبدأ من منتصف آية أو تحتوي بسملة أو أخطاء تفريغ أو آيات متكررة.',
          approach: 'استرجاع المرشحين ثم استخدام محاذاة محلية تتحمل الفجوات بدل المطابقة الحرفية.',
          solution: 'تطبيع عربي حتمي وفهرس معكوس ومحاذاة Smith-Waterman مع كشف الالتباس ورفض غير القرآن.',
          outcome: 'تحديد دقيق للمقاطع عبر 114 سورة (6,236 آية) دون فرض مواضع خاطئة.',
        },
        {
          title: 'منع تسرب البيانات أثناء تدريب نماذج القراء',
          difficulty: 'التسجيلات المكررة أو المصنفة خطأً أو عالية النقاء ترفع دقة الاختبار بشكل مضلل.',
          approach: 'تنظيف البيانات قبل التقسيم ومحاكاة ظروف التسجيل الواقعية.',
          solution: 'إزالة التكرارات وتنقية الملفات الخاطئة وتطبيق محاكاة الميكروفون والصدى في خط التدريب.',
          outcome: 'تعميم موثوق على تسجيلات الهاتف الحقيقية ومقاطع الوسائط المشتركة.',
        },
      ],
      challenges: [
        'تقليل التنافس على المعالج واستهلاك الذاكرة القصوى على الهاتف عبر تشغيل محركي الاستدلال بشكل متتابع بعيدًا عن خيط الواجهة',
        'تصدير نموذج scikit-learn OvR RBF-SVM إلى صيغة ثنائية مدمجة QSVM v3 بـ float16 مع حساب النتيجة مباشرة بـ Dart',
        'التسامح مع أخطاء التفريغ الصوتي والآيات غير المكتملة والبسملة والعبارات المكررة مع رفض المقاطع غير القرآنية',
        'منع تسرب البيانات أثناء تدريب نماذج القراء عبر إزالة التكرارات وتنقية الملفات الخاطئة ومحاكاة الميكروفون والصدى',
      ],
      resultsAndLessons: {
        results: [
          'تحقيق دقة تصنيف 89.83% وMacro-F1 بنسبة 87.88% عبر 31 قارئًا مع رفض التوقعات منخفضة الثقة.',
          'إطلاق تطبيق أندرويد APK يعمل 100% بدون إنترنت بنموذج INT8 حجمه 34.41 MiB ومحاذاة لـ 6,236 آية.',
        ],
        lessons: [
          'في الذكاء الاصطناعي على الهاتف، هندسة النظام — التكميم وعزل الخيوط وسقف الذاكرة — لا تقل أهمية عن اختيار النموذج.',
          'الجمع بين التعرف الصوتي العصبي والمحاذاة الحتمية (Smith-Waterman) يعطي ضمانات موثوقية عالية عندما لا يصلح عرض المخرج العصبي الخام.',
        ],
      },
    },
  },
  balegh: {
    title: 'بليغ',
    productType: 'منصة إدارة تعلم إنتاجية (LMS)',
    status: 'يعمل في الإنتاج',
    roleShort: 'مهندس منتج وFull-Stack',
    highlights: [
      'معمارية Modular Monolith بـ ASP.NET Core 10',
      'صلاحيات مبنية على الأذونات وتدوير آمن لـ Refresh Tokens',
      'محتوى تعليمي محمي وسجل نتائج ثابت للاختبارات',
      'كاش وRate Limiting عبر Redis وAngular 20 SSR',
      'نشر حاويات Docker على AWS EC2 وS3 وNginx وAnsible',
    ],
    summary: 'منصة تعليمية عربية تعمل في الإنتاج للاستعداد لاختبارات القدرات والتحصيلي، تجمع الدورات والاختبارات والمحتوى التعليمي المحمي وإدارة الصلاحيات وبنية تحتية على AWS.',
    detail: {
      overview: 'بليغ منصة تعليمية عربية حية موجهة للاستعداد لاختبارات القدرات الكمي واللفظي والتحصيلي. تجمع دليل الدورات العام، وتجربة الطالب التعليمية، وإدارة المحتوى والدورات، والاختبارات، والملفات، وإدارة الوصول، والأدوات التشغيلية في نظام إنتاجي واحد.',
      problem: 'كان المطلوب تقديم محتوى تعليمي عربي منظم بتجربة RTL قوية، مع الحفاظ على أمان الدروس والملفات والاختبارات والنتائج وعمليات الإدارة وسهولة التحكم فيها، وبناء النظام كمنتج إنتاجي حقيقي قابل للنشر والتشغيل.',
      solution: 'باك إند Modular Monolith أحادي المستأجر مبني باستخدام ASP.NET Core 10 وPostgreSQL، مع واجهة Angular 20 تدعم SSR وHydration. يستخدم Redis للكاش والـ rate limiting، ويحافظ NSwag على تطابق عقد الـ API بين الباك إند والفرونت إند، بينما يعمل النظام في الإنتاج داخل Docker خلف Nginx على AWS مع تخزين الملفات على S3.',
      role: 'مهندس منتج وFull-Stack: صممت معمارية الباك إند وتدفقات الدومين، ونفذت المصادقة والتفويض المبني على الصلاحيات وواجهات API الخاصة بالتعلم والإدارة وقاعدة البيانات والبنية التحتية للإنتاج، كما شاركت في بناء واجهة Angular وتجربة RTL العربية وتدفقات الطالب والإدارة وSSR/Hydration والتكامل الكامل بين الفرونت إند والباك إند.',
      contributions: [
        {
          area: 'هندسة الباك إند والمعمارية',
          items: [
            'تصميم Modular Monolith بـ ASP.NET Core 10 مقسم إلى وحدات Identity وStudent وAdmin وNotifications وBackground Jobs.',
            'تنفيذ مصادقة الطلاب والإدارة بـ ASP.NET Core Identity وJWT وتدوير Refresh Tokens وصلاحيات Owner وAdmin وStudent.',
            'بناء واجهات API لدليل الدورات والدروس والملفات المحمية والاختبارات ذات النتائج التاريخية وتفعيل الوصول اليدوي.',
          ],
        },
        {
          area: 'قاعدة البيانات والكاش',
          items: [
            'نمذجة قاعدة بيانات PostgreSQL عبر Entity Framework Core للدورات والأقسام والدروس والاختبارات وقواعد الوصول.',
            'دمج Redis للكاش الموزع وحالة API rate limiting والتنسيق التشغيلي.',
          ],
        },
        {
          area: 'الواجهة الأمامية وSSR',
          items: [
            'بناء واجهة Angular 20 عربية RTL بمكونات مستقلة وServer-Side Rendering وHydration للصفحات العامة.',
            'توليد عميل Angular API تلقائيًا من عقد OpenAPI عبر NSwag لمنع انحراف العقود.',
          ],
        },
        {
          area: 'البنية التحتية والنشر',
          items: [
            'تجهيز ونشر حزمة Docker Compose على AWS EC2 خلف Nginx باستخدام Ansible.',
            'إعداد Amazon S3 لتخزين ملفات ووسائط المنصة في الإنتاج.',
          ],
        },
      ],
      featureGroups: [
        {
          group: 'تجربة التعلم والاختبارات',
          items: [
            'تجربة عربية RTL بالكامل لدليل الدورات العام ومسار الطالب (أقسام، دروس، وملفات محمية).',
            'اختبارات بمحاولات محفوظة وسجل نتائج تاريخي ثابت.',
            'تفعيل يدوي للوصول إلى الدورات مع تدفق اشتراك وتواصل عبر واتساب.',
          ],
        },
        {
          group: 'الأمان وإدارة المنصة',
          items: [
            'رموز JWT قصيرة العمر مع تدوير آمن لـ refresh tokens دون تخزين بيانات اعتماد طويلة العمر في المتصفح.',
            'أدوار وصلاحيات منفصلة للـ Owner والـ Admin والـ Student لحماية المحتوى والعمليات الإدارية.',
            'تدفقات إدارية كاملة لإنشاء الدورات والمحتوى وإدارة وصول الطلاب.',
          ],
        },
        {
          group: 'الأداء والتشغيل الإنتاجي',
          items: [
            'Angular 20 SSR وHydration للصفحات العامة لتسريع التحميل الأولي وتحسين SEO.',
            'كاش وAPI rate limiting عبر Redis وتوليد عملاء API تلقائيًا بـ NSwag.',
            'نشر Docker Compose على AWS EC2 خلف Nginx مع تخزين S3 وتجهيز Ansible.',
          ],
        },
      ],
      architecture: [
        'Modular Monolith باستخدام ASP.NET Core 10 ومقسم إلى وحدات Identity وStudent وAdmin وNotifications وBackground Jobs',
        'تخزين PostgreSQL من خلال Entity Framework Core مع ASP.NET Core Identity للمستخدمين والأدوار',
        'تطبيق Angular 20 مع SSR وHydration وStandalone Components وعميل API مولد باستخدام NSwag',
        'Redis للكاش الموزع وحالة الـ rate limiting والتنسيق التشغيلي',
        'نشر Docker Compose على AWS EC2 خلف Nginx مع استخدام S3 لملفات ووسائط المنصة',
      ],
      architectureDiagram: {
        summary:
          'يستقبل Nginx الطلبات ويوجهها إلى واجهة Angular 20 SSR وباك إند ASP.NET Core 10 Modular Monolith داخل Docker على AWS EC2 مع PostgreSQL وRedis وAmazon S3.',
        layers: [
          {
            label: 'البوابة والواجهة الأمامية',
            nodes: [
              { name: 'Nginx Reverse Proxy', detail: 'توجيه حركة SSR العامة وطلبات الـ API على AWS EC2', badge: 'حافة' },
              { name: 'Angular 20 (SSR + Hydration)', detail: 'واجهة عربية RTL مع عملاء API مولدين عبر NSwag', badge: 'ويب' },
            ],
          },
          {
            label: 'ASP.NET Core 10 Modular Monolith',
            nodes: [
              { name: 'Identity وRBAC', detail: 'ASP.NET Core Identity وJWT وتدوير Refresh Tokens وسياسات الصلاحيات', badge: 'وحدة' },
              { name: 'Student وAdmin', detail: 'دليل الدورات، الدروس والملفات المحمية، الاختبارات، وتفعيل الاشتراكات', badge: 'وحدة' },
              { name: 'Notifications وJobs', detail: 'الإشعارات التشغيلية والمعالجة الخلفية', badge: 'وحدة' },
            ],
          },
          {
            label: 'البيانات والكاش والتخزين',
            nodes: [
              { name: 'PostgreSQL', detail: 'قاعدة البيانات الرئيسية عبر Entity Framework Core', badge: 'بيانات' },
              { name: 'Redis', detail: 'الكاش الموزع وحالة API rate limiting', badge: 'كاش' },
              { name: 'Amazon S3', detail: 'تخزين وسائط الدورات والملفات التعليمية في الإنتاج', badge: 'تخزين' },
            ],
          },
        ],
      },
      decisions: [
        {
          title: 'اختيار Modular Monolith بدلًا من Microservices',
          context: 'يضم بليغ وحدات الهوية وتعلم الطلاب والإدارة والإشعارات والمهام الخلفية.',
          constraint: 'بصفته منصة إنتاجية تُشغّل بدون فريق بنية تحتية كبير، فإن الخدمات الموزعة تضيف تعقيدًا شبكيًا وتشغيليًا.',
          decision: 'بناء باك إند ASP.NET Core 10 كـ Modular Monolith أحادي المستأجر بحدود وحدات واضحة.',
          reasoning: 'يحافظ على فصل المسؤوليات ومعاملات PostgreSQL القوية مع بساطة النشر والتشخيص.',
          tradeoffs: 'تتوسع الوحدات معًا كوحدة نشر واحدة وتتطلب انضباطًا لمنع التداخل بينها.',
          outcome: 'تشغيل مستقر ومباشر في الإنتاج على AWS EC2 عبر Docker Compose.',
        },
        {
          title: 'استخدام Redis للكاش وAPI Rate Limiting',
          context: 'تحتاج الصفحات العامة ونقاط النهاية المحمية إلى استجابة سريعة وحماية ضد الطلبات المكثفة.',
          constraint: 'الكاش وعدادات التقييد داخل الذاكرة تضيع مع إعادة التشغيل ولا تتشارك بسلاسة.',
          decision: 'اعتماد Redis كمخزن مشترك للكاش وحالة الـ rate limiting والتنسيق التشغيلي.',
          reasoning: 'يخفف ضغط القراءة المتكررة عن PostgreSQL ويبقي عدادات التقييد سريعة ومركزية.',
          tradeoffs: 'يتطلب إدارة إبطال الكاش عند تحديث الدورات أو الصلاحيات وتشغيل حاوية إضافية.',
        },
        {
          title: 'Angular 20 SSR وHydration مع توليد العملاء بـ NSwag',
          context: 'صفحات الدورات العامة هي نقطة الاكتشاف الأولى للطلاب الباحثين عن الاستعداد للقدرات والتحصيلي.',
          constraint: 'تطبيقات SPA الصرفة تؤخر العرض الأول وتضعف الأرشفة، والتطوير السريع يعرض عقود API للانحراف.',
          decision: 'تفعيل SSR وHydration في Angular 20 للصفحات العامة وتوليد عملاء TypeScript تلقائيًا بـ NSwag.',
          reasoning: 'يسرّع SSR التحميل الأولي ويحسن SEO، بينما يكشف NSwag أي تعارض في العقود وقت البناء.',
          tradeoffs: 'يتطلب حراسة الكود المعتمد على المتصفح وتشغيل عملية SSR داخل Docker.',
          outcome: 'صفحات عربية سريعة التحميل وتزامن مستمر بين الفرونت إند والباك إند.',
        },
      ],
      structuredChallenges: [
        {
          title: 'فرض التفويض بثبات على المحتوى المحمي والعمليات الإدارية',
          difficulty: 'تجمع الدورات بين معاينات عامة ودروس وملفات واختبارات محمية يجب تقييدها بالاشتراك والصلاحيات.',
          approach: 'توحيد سياسات الصلاحيات عبر أدوار Owner وAdmin وStudent بدل الفحوصات المتفرقة.',
          solution: 'فرض التحقق من الصلاحيات والاشتراك على كل نقطة نهاية للدروس والملفات والاختبارات والإدارة.',
          outcome: 'حماية متسقة للمحتوى التعليمي والعمليات الإدارية عبر كامل الـ API.',
        },
        {
          title: 'تدوير آمن للرموز دون تخزين بيانات اعتماد طويلة العمر في المتصفح',
          difficulty: 'إبقاء جلسة الطالب سلسة دون تعريض بيانات اعتماد طويلة العمر لمخاطر تخزين المتصفح.',
          approach: 'فصل رموز الوصول قصيرة العمر عن جلسات التحديث الدورية المتتبعة على الخادم.',
          solution: 'تنفيذ JWT access tokens مع تدوير آمن لـ refresh tokens بالتكامل مع ASP.NET Core Identity.',
          outcome: 'تقليص نافذة تعرض الرموز مع تجربة استخدام سلسة.',
        },
        {
          title: 'الحفاظ على تزامن عقد الـ API أثناء التطور السريع للمنتج',
          difficulty: 'التعديلات المتكررة على نماذج الدورات والاختبارات تجعل كتابة DTOs يدويًا عرضة للأخطاء.',
          approach: 'اعتماد مواصفات OpenAPI في الباك إند كمصدر حقيقة وحيد.',
          solution: 'أتمتة توليد عملاء Angular API عبر NSwag مباشرة من الباك إند.',
          outcome: 'ظهور أي اختلاف في العقود فورًا كخطأ ترجمة في TypeScript بدلًا من أعطال وقت التشغيل.',
        },
      ],
      challenges: [
        'بناء تجربة عربية RTL مصقولة ومتناسقة عبر الصفحات العامة وتدفقات الطالب والإدارة',
        'فرض التفويض بشكل ثابت على الدروس والملفات والاختبارات والنتائج وعمليات الإدارة المحمية',
        'تصميم تدوير آمن لـ access tokens وrefresh tokens بدون تخزين بيانات اعتماد طويلة العمر داخل المتصفح',
        'الحفاظ على تزامن عقد الفرونت إند والباك إند أثناء تطور المنتج بسرعة',
        'تأمين التطبيق والبنية التحتية بما يناسب إطلاقا عاما حقيقيا في بيئة الإنتاج',
      ],
      resultsAndLessons: {
        results: [
          'إطلاق وتشغيل المنصة حيًا في الإنتاج على balegh-academy.com عبر AWS EC2 وDocker Compose وNginx وAnsible وAmazon S3.',
          'تقديم تجربة عربية RTL متكاملة تشمل دليل الدورات، وتجربة الطالب والاختبارات، وإدارة الصلاحيات والمحتوى.',
        ],
        lessons: [
          'توليد عملاء الـ API تلقائيًا عبر NSwag يوفر وقتًا كبيرًا ويمنع أخطاء التكامل في المنتجات سريعة التطور.',
          'أتمتة النشر وتجهيز الخادم (Docker Compose + Ansible) منذ البداية تجعل تأمين الإنتاج قابلًا للتكرار.',
        ],
      },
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
    productType: translation.productType ?? project.productType,
    status: translation.status ?? project.status,
    roleShort: translation.roleShort ?? project.roleShort,
    highlights: translation.highlights ?? project.highlights,
    previewBlueprint: translation.previewBlueprint ?? project.previewBlueprint,
    summary: translation.summary,
    tags: project.tags.map((tag) => localizeTerm(tag, language)),
    featuredTags: project.featuredTags?.map((tag) => localizeTerm(tag, language)),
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
      ...(translation.detail.contributions ? { contributions: translation.detail.contributions } : {}),
      ...(translation.detail.featureGroups ? { featureGroups: translation.detail.featureGroups } : {}),
      ...(translation.detail.architectureDiagram ? { architectureDiagram: translation.detail.architectureDiagram } : {}),
      ...(translation.detail.decisions ? { decisions: translation.detail.decisions } : {}),
      ...(translation.detail.structuredChallenges ? { structuredChallenges: translation.detail.structuredChallenges } : {}),
      ...(translation.detail.resultsAndLessons ? { resultsAndLessons: translation.detail.resultsAndLessons } : {}),
    },
  }
}

type ScreenshotTranslation = Pick<ProjectScreenshot, 'title' | 'description'>

const screenshotArabic: Record<string, ScreenshotTranslation[]> = {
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

