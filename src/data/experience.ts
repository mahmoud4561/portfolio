import type { LocalizedText } from './profile';

export interface ServiceItem {
  id: string;
  number: string;
  title: LocalizedText;
  description: LocalizedText;
  deliverables: LocalizedText;
  idealFor: LocalizedText;
  highlights: LocalizedText[];
}

export interface ProcessStep {
  number: string;
  title: LocalizedText;
  description: LocalizedText;
  output: LocalizedText;
}

export interface ExperienceItem {
  id: string;
  organization: string;
  role: LocalizedText;
  period: LocalizedText;
  summary: LocalizedText;
  impact: LocalizedText;
  highlights: LocalizedText[];
}

export interface SkillItem {
  id: string;
  name: string;
  category: LocalizedText;
  code: string;
  focus: LocalizedText;
}

export const services: ServiceItem[] = [
  {
    id: 'landing-pages',
    number: '01',
    title: {
      en: 'High-Converting Landing Pages',
      ar: 'صفحات هبوط احترافية',
    },
    description: {
      en: 'Fast, SEO-friendly landing pages with smooth GSAP/Framer Motion animations designed to convert visitors into clients.',
      ar: 'صفحات هبوط سريعة وصديقة لمحركات البحث مع حركات سلسة مصممة لتحويل الزوار إلى عملاء.',
    },
    deliverables: {
      en: 'Responsive Layout · Motion Choreography · Core Web Vitals',
      ar: 'تصميم متجاوب · حركات سلسة · أداء عالٍ لمحركات البحث',
    },
    idealFor: {
      en: 'Product launches, founder portfolios, and studio campaigns needing instant first paint.',
      ar: 'إطلاق المنتجات، مواقع رواد الأعمال، والحملات التي تحتاج سرعة تحميل فورية.',
    },
    highlights: [
      {
        en: 'Immediate first-paint hero rendering with zero blocking preloaders (LCP < 1.5s target).',
        ar: 'عرض فوري للقسم الرئيسي بدون شاشات انتظار تعطل التحميل (استهداف LCP أقل من 1.5 ثانية).',
      },
      {
        en: 'GPU-composited scroll reveals and micro-interactions respecting prefers-reduced-motion.',
        ar: 'حركات تمرير وتفاعلات دقيقة تعمل بسلاسة مع احترام إعدادات تقليل الحركة.',
      },
      {
        en: 'Clean semantic HTML, OpenGraph metadata, and mobile-first responsive tuning down to 375px.',
        ar: 'هيكلة دلالية نظيفة، تهيئة لمحركات البحث، واستجابة متقنة حتى شاشات 375px.',
      },
    ],
  },
  {
    id: 'react-nextjs-apps',
    number: '02',
    title: {
      en: 'React & Next.js Web Apps',
      ar: 'تطبيقات ويب بـ React و Next.js',
    },
    description: {
      en: 'Scalable, responsive dashboards, digital menus, and custom web interfaces with clean component architecture.',
      ar: 'لوحات تحكم، قوائم طعام إلكترونية، وواجهات ويب متجاوبة وقابلة للتوسع بكود نظيف.',
    },
    deliverables: {
      en: 'TypeScript Architecture · State Management · API Integration',
      ar: 'هيكلة TypeScript · إدارة الحالة · ربط الواجهات البرمجية',
    },
    idealFor: {
      en: 'Interactive SaaS dashboards, hospitality digital menus, and data-rich client portals.',
      ar: 'لوحات التحكم التفاعلية، قوائم المطاعم الرقمية، وتطبيقات البيانات المخصصة.',
    },
    highlights: [
      {
        en: 'Modular TypeScript component systems built for long-term maintainability and team handoff.',
        ar: 'مكونات TypeScript منظمة ومفصولة بعناية لتسهيل التطوير المستقبلي وتسليمها لأي فريق.',
      },
      {
        en: 'Interactive filtering, keyboard navigation, command palettes, and instant client-side feedback.',
        ar: 'فلترة تفاعلية، دعم اختصارات لوحة المفاتيح، وتجربة استخدام فورية وسريعة الاستجابة.',
      },
      {
        en: 'Custom data visualizations with Canvas 2D, SVG charts, and structured CSV exports.',
        ar: 'تصور بيانات مخصص باستخدام Canvas 2D ومخططات SVG مع تصدير منظم للبيانات.',
      },
    ],
  },
  {
    id: 'figma-to-code',
    number: '03',
    title: {
      en: 'Figma to Code',
      ar: 'تحويل التصميمات إلى كود',
    },
    description: {
      en: 'Pixel-accurate implementation of UI/UX designs into clean, maintainable Tailwind CSS & TypeScript code.',
      ar: 'تحويل تصميمات Figma بدقة عالية إلى كود Tailwind CSS وTypeScript نظيف وسهل التعديل.',
    },
    deliverables: {
      en: 'Design Tokens · Full RTL/LTR Support · Accessible Markup',
      ar: 'نظام ألوان وخطوط · دعم كامل للعربية RTL · كود قابل للصيانة',
    },
    idealFor: {
      en: 'Designers, agencies, and startups turning finalized Figma specs into production code.',
      ar: 'المصممين، الوكالات، والشركات الناشئة لتحويل ملفات Figma الجاهزة إلى كود إنتاجي.',
    },
    highlights: [
      {
        en: 'Strict Tailwind logical properties (ms-*, pe-*, start-*, end-*) for seamless EN/AR RTL mirroring.',
        ar: 'استخدام خصائص Tailwind المنطقية لضمان انعكاس كامل ومتناسق بين العربية والإنجليزية.',
      },
      {
        en: 'Faithful typography scales, spacing rhythm, and contrast verification across every breakpoint.',
        ar: 'التزام دقيق بمقاسات الخطوط والمسافات وتباين الألوان عبر جميع مقاسات الشاشات.',
      },
      {
        en: 'Accessible focus states, native HTML semantics, and resilient media fallbacks.',
        ar: 'دعم كامل لإمكانية الوصول، عناصر HTML قياسية، وحماية ضد فشل تحميل الصور.',
      },
    ],
  },
];

export const freelanceProcess: ProcessStep[] = [
  {
    number: '01',
    title: { en: 'Scope & Architecture', ar: 'تحليل النطاق والهيكلة' },
    description: {
      en: 'We align on goals, target users, bilingual LTR/RTL needs, and technical structure before writing a single line of code.',
      ar: 'نتفق على الأهداف، الجمهور المستهدف، متطلبات العربية والإنجليزية، والهيكلة التقنية قبل بدء البرمجة.',
    },
    output: {
      en: 'Component Map · Clear Timeline',
      ar: 'خريطة المكونات · جدول زمني واضح',
    },
  },
  {
    number: '02',
    title: { en: 'UI Engineering & Design System', ar: 'هندسة الواجهة ونظام التصميم' },
    description: {
      en: 'Building responsive layouts, typography tokens, and modular React & Tailwind CSS components with strict TypeScript safety.',
      ar: 'بناء التصميم المتجاوب، نظام الخطوط والألوان، ومكونات React وTailwind CSS بدقة TypeScript.',
    },
    output: {
      en: 'Production Components · Responsive Grid',
      ar: 'مكونات جاهزة للإنتاج · شبكة متجاوبة',
    },
  },
  {
    number: '03',
    title: { en: 'Motion & Interaction Craft', ar: 'تجربة الحركة والتفاعل' },
    description: {
      en: 'Adding purposeful GSAP and Motion choreography, smooth state transitions, and keyboard-first ergonomics without layout jank.',
      ar: 'إضافة حركات مدروسة بـ GSAP وMotion وانتقالات سلسة وتجربة لوحة مفاتيح سريعة دون التأثير على الأداء.',
    },
    output: {
      en: '60 FPS Transitions · Reduced-Motion Safe',
      ar: 'حركات 60 FPS · دعم تقليل الحركة',
    },
  },
  {
    number: '04',
    title: { en: 'Performance Audit & Launch', ar: 'مراجعة الأداء والإطلاق' },
    description: {
      en: 'Testing across desktop and mobile viewports (375px–1440px) in both LTR and RTL, optimizing assets, and shipping cleanly to Vercel.',
      ar: 'اختبار شامل على الموبايل وسطح المكتب (375px–1440px) بالعربية والإنجليزية وتحسين الأداء قبل النشر.',
    },
    output: {
      en: 'Clean Repository · Ready to Deploy',
      ar: 'كود نظيف وموثق · جاهز للنشر',
    },
  },
];

export const skills: SkillItem[] = [
  {
    id: 'react-next',
    name: 'React / Next.js',
    category: { en: 'App Architecture', ar: 'بناء التطبيقات' },
    code: 'JSX',
    focus: {
      en: 'App Router, SSG, modular client islands, reusable component architecture',
      ar: 'App Router، التوليد الثابت SSG، وهيكلة المكونات القابلة للتوسع',
    },
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    category: { en: 'Type Safety', ar: 'كتابة كود آمن' },
    code: 'TS',
    focus: {
      en: 'Strict typed data payloads, pure utility modules, predictable state flows',
      ar: 'أنواع بيانات صارمة، وحدات منطق نقية، وإدارة حالة موثوقة',
    },
  },
  {
    id: 'tailwind',
    name: 'Tailwind CSS',
    category: { en: 'Design Systems', ar: 'أنظمة التصميم' },
    code: 'CSS',
    focus: {
      en: 'Logical LTR/RTL properties, custom design tokens, responsive layouts',
      ar: 'خصائص منطقية للعربية والإنجليزية، أنظمة تصميم دقيقة، وتجاوب كامل',
    },
  },
  {
    id: 'motion',
    name: 'GSAP & Motion',
    category: { en: 'Interaction Craft', ar: 'تجارب الحركة' },
    code: 'FX',
    focus: {
      en: 'Scroll-linked choreography, shared layout transitions, GPU-composited motion',
      ar: 'حركات مرتبطة بالتمرير، انتقالات سلسة، وأداء عالٍ على المعالج الرسومي',
    },
  },
  {
    id: 'canvas-d3',
    name: 'D3-Geo & Canvas',
    category: { en: 'Data Visuals', ar: 'تصور البيانات' },
    code: '3D',
    focus: {
      en: 'Orthographic 3D globe math, TopoJSON cartography, spectral & radar visuals',
      ar: 'إسقاطات الكرة الأرضية ثلاثية الأبعاد، خرائط TopoJSON، ومخططات البيانات',
    },
  },
  {
    id: 'git',
    name: 'Git & GitHub',
    category: { en: 'Team Workflow', ar: 'إدارة الكود' },
    code: 'GIT',
    focus: {
      en: 'Structured pull requests, student code reviews, clean release handoffs',
      ar: 'مراجعة الكود، إدارة الفروع، وتسليم مشاريع منظم للفرق والعملاء',
    },
  },
];

export const experiences: ExperienceItem[] = [
  {
    id: 'ieee-sohag',
    organization: 'IEEE Sohag Student Branch',
    role: { en: 'Head of Front-End', ar: 'رئيس لجنة الـ Front-End' },
    period: { en: '2026 – Present', ar: '2026 – الآن' },
    summary: {
      en: 'Leading the Front-End technical track for ~40 students, structuring learning roadmaps, code reviews, and hands-on team workflows.',
      ar: 'قيادة المسار التقني للـ Front-End لحوالي 40 طالباً، وتنظيم خطط التعلم ومراجعة الكود وإدارة فرق العمل.',
    },
    impact: {
      en: '~40 Students Mentored · Structured Roadmaps · Code Reviews',
      ar: 'توجيه ~40 طالباً · خطط تعليمية منظمة · مراجعات كود عملية',
    },
    highlights: [
      {
        en: 'Designed a progressive front-end curriculum covering semantic HTML, modern CSS, JavaScript, and React.',
        ar: 'تصميم خطة تعليمية متدرجة تشمل HTML الدلالي وCSS الحديثة وJavaScript وReact.',
      },
      {
        en: 'Conduct regular pull-request code reviews focused on clean component structure, accessibility, and responsive polish.',
        ar: 'إجراء مراجعات كود دورية تركز على نظافة المكونات، إمكانية الوصول، ودقة التجاوب.',
      },
      {
        en: 'Coordinated hands-on student team workflows simulating real production Git collaboration.',
        ar: 'إدارة فرق عمل طلابية تطبيقية تحاكي بيئة العمل الحقيقية باستخدام Git وGitHub.',
      },
    ],
  },
  {
    id: 'cipher-team',
    organization: 'Cipher Team',
    role: { en: 'Front-End Instructor', ar: 'مدرب واجهات أمامية (Front-End)' },
    period: { en: '2026 – Present', ar: '2026 – الآن' },
    summary: {
      en: 'Teaching HTML, CSS, JavaScript, and responsive web development fundamentals through practical, project-based sessions.',
      ar: 'تدريس أساسيات HTML وCSS وJavaScript وتطوير الويب المتجاوب عبر جلسات عملية قائمة على المشاريع.',
    },
    impact: {
      en: 'Project-Based Bootcamps · HTML/CSS/JS Foundations',
      ar: 'معسكرات تطبيقية · أساسيات الويب المتجاوب',
    },
    highlights: [
      {
        en: 'Simplified layout fundamentals (Flexbox, Grid, fluid spacing) so beginners ship clean responsive pages early.',
        ar: 'تبسيط أساسيات التخطيط (Flexbox وGrid والمسافات المرنة) لتمكين المبتدئين من بناء صفحات متجاوبة بسرعة.',
      },
      {
        en: 'Guided students through live debugging, DOM interactivity, and structured project milestones.',
        ar: 'توجيه المتدربين خلال جلسات عملية لحل المشكلات وبناء تفاعلات DOM ومشاريع حقيقية.',
      },
    ],
  },
];

export const recognitionMilestones = [
  {
    id: 'nasa-space-apps-2026',
    year: '2026',
    organization: 'NASA Space Apps Challenge · Team Astronative',
    title: {
      en: 'Galactic Problem Solver — TerraMatch',
      ar: 'جائزة Galactic Problem Solver — مشروع TerraMatch',
    },
    summary: {
      en: 'Built an interactive planetary analog exploration platform in 48 hours unifying 20 Earth-Moon/Mars analog sites, a 60 FPS Canvas 3D globe, SRTM topographic contours, ISRU spectral analytics, and CSV telemetry export.',
      ar: 'بناء منصة استكشاف ومطابقة النظائر الكوكبية خلال 48 ساعة تجمع 20 موقعاً أرضياً مشابهاً للقمر والمريخ، كرة ثلاثية الأبعاد بـ 60 FPS، طبقات تضاريس SRTM، تقارير ISRU، وتصدير CSV.',
    },
    slug: 'terramatch',
  },
  {
    id: 'sohag-university',
    year: 'Year 3',
    organization: 'Sohag University · Faculty of Science',
    title: {
      en: 'B.Sc. Student in Statistics & Computer Science',
      ar: 'طالب إحصاء وعلوم حاسب — الفرقة الثالثة',
    },
    summary: {
      en: 'Combining analytical, mathematical, and statistical rigor with front-end engineering—directly informing data visualization, weighted matching formulas, and performance-conscious UI systems.',
      ar: 'الجمع بين التفكير الإحصائي والرياضي وهندسة الواجهات الأمامية—مما ينعكس مباشرة على تصور البيانات، الخوارزميات الموزونة، وبناء واجهات عالية الأداء.',
    },
    slug: null,
  },
];
