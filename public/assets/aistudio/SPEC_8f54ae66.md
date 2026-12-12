# Portfolio Technical Specification (`SPEC.md`)
**Owner:** Mahmoud Abdelzaher (`Mahmoud Abdelzaher` / `محمود عبدالظاهر`)  
**Positioning:** Freelance Front-End Developer  
**Target Deployment:** Vercel  

---

## 1. Core Direction & Product Goals
- **Primary Goal:** Convert freelance clients by showcasing high-craft UI engineering, fast performance, clear services, and a deep flagship case study.
- **Positioning:** Front-End Developer only (no cybersecurity or unrelated tracks).
- **Internationalization (i18n):**
  - Default language: **English (`en`, `dir="ltr"`)**.
  - Full live toggle to **Arabic (`ar`, `dir="rtl"`)** from the top `TelemetryBar` and `CommandPalette (⌘K)`.
  - **Strict CSS Rule:** Use Tailwind **Logical Properties** exclusively (`ms-*`, `me-*`, `ps-*`, `pe-*`, `text-start`, `text-end`, `start-*`, `end-*`) so the entire layout mirrors seamlessly in RTL.
- **Contact & CV:**
  - **No CV download button** in v1.
  - Primary contact channels: **Email** (with 1-click copy + toast), **LinkedIn**, and **GitHub**.

---

## 2. Tech Stack & System Architecture
- **Framework:** Next.js (App Router) + TypeScript
- **Styling:** Tailwind CSS
- **Animation:** GSAP (`gsap`, `@gsap/react`, `ScrollTrigger`) + Framer Motion (`framer-motion`)
- **UI Utilities:** `cmdk` (for `⌘K` Command Palette), `lucide-react` (icons)
- **Rendering Strategy:**
  - **SSG (Static Site Generation)** for all routes (`/`, `/work/[slug]`) to guarantee instant First Contentful Paint, SEO, and **LCP < 1.5s**.
  - **No blocking preloader:** Hero content and `<h1>` must render immediately on first paint.
  - **Client Islands (`"use client"`):** Isolated strictly to interactive widgets (`TelemetryBar`, `CursorSpotlight`, `CommandPalette`, motion wrappers, and language switcher).

---

## 3. Design System ("The Freelance Hybrid")
Combines **Brittany Chiang's** clean dark engineering aesthetic + radial cursor spotlight, **Carter Ogunsola's** live telemetry header + `⌘K` palette, and **Dennis Snellenberg's** visual-first flagship showcase + curved footer bridge.

### Color Tokens
| Token | Hex / Tailwind | Usage |
| :--- | :--- | :--- |
| **Background** | `#0B0F17` | Main page background |
| **Surface / Card** | `#111827` | Cards, modals, mockups (`border border-white/10`) |
| **Primary Text** | `#F8FAFC` | Headings and primary copy |
| **Secondary Text** | `#94A3B8` | Descriptions, metadata, captions |
| **Accent** | `#2DD4BF` (Teal) / `#10B981` (Emerald) | Active states, pulsing availability dot, links, hover highlights |

### Typography (`next/font/google`)
- **English Sans:** `Inter`
- **Monospace / Telemetry:** `JetBrains Mono`
- **Arabic Sans:** `IBM Plex Sans Arabic`

---

## 4. Folder Structure & Routes (v1)
*(Note: `/lab` and `/archive` are intentionally deferred until 4+ projects are published.)*

```plaintext
public/
├── favicon.svg
├── og-image.png
└── images/
    ├── avatar.jpg
    └── terramatch/
        ├── cover.webp
        ├── hero-3d-globe.webp
        ├── topo-thermal-modes.webp
        └── isru-report-modal.webp

src/
├── app/
│   └── [locale]/
│       ├── layout.tsx              # Fonts (EN/AR), dir="ltr"|"rtl", TelemetryBar, CommandPalette
│       ├── page.tsx                # SSG Home Page
│       └── work/[slug]/page.tsx    # SSG Visual-First Case Study Page
├── components/
│   ├── common/
│   │   └── SafeImage.tsx           # next/image wrapper with aspect-ratio & graceful fallback
│   ├── layout/
│   │   ├── TelemetryBar.tsx        # Monogram + Availability + Sohag Clock + [EN|عربي] + ⌘K
│   │   └── CurvedFooter.tsx        # Curved SVG scroll transition + Copy Email + LinkedIn + GitHub
│   ├── sections/
│   │   ├── HeroSection.tsx         # Freelance Value Prop + 2 CTAs
│   │   ├── ServicesGrid.tsx        # 3 Freelance Service Cards
│   │   ├── FlagshipProject.tsx     # Full-width 2-Column Showcase for TerraMatch
│   │   ├── AboutSection.tsx        # Avatar (grayscale -> color hover) + Quick Facts + Bio
│   │   └── ExperienceList.tsx      # IEEE Sohag SB + Cipher Team
│   ├── motion/
│   │   └── CursorSpotlight.tsx     # Radial spotlight (desktop hover devices only)
│   └── widgets/
│       └── CommandPalette.tsx      # ⌘K modal using cmdk + Framer Motion
└── data/
    ├── profile.ts
    ├── projects.ts                 # Includes TerraMatch full case study payload
    ├── experience.ts               # Services & Experiences
    └── about.ts
```

---

## 5. Page Flow & Section Specifications

### Home Page (`/[locale]`)
1. **`TelemetryBar` (Sticky, height `44px`):**
   - **Start:** Monogram `MA` + pulsing green dot `● Available for Freelance`.
   - **End:** Live Sohag clock (`Africa/Cairo` via `Intl.DateTimeFormat`) + Language Switcher `[ EN | عربي ]` + `[ ⌘K ]` button.
2. **`HeroSection`:**
   - Direct freelance headline + concise 2-line value proposition.
   - 2 CTAs: Primary **Start a Project** (scrolls to `#contact`) + Secondary **View Work** (scrolls to `#work`).
3. **`ServicesGrid` (`#services`):**
   - 3 cards (`Landing Pages`, `React & Next.js Web Apps`, `Figma to Code`) with subtle hover border/spotlight highlight.
4. **`FlagshipProject` (`#work`):**
   - Full-width 2-column showcase card for **TerraMatch** (scales automatically when more projects are added to `projects.ts`).
   - Column 1: Visual preview (`/images/terramatch/cover.webp`).
   - Column 2: Summary, proof metrics (`Galactic Problem Solver`, `48 Hours`, `20+ Sites`), tech stack pills, and CTAs (`Case Study →` & `Live Demo ↗` / `GitHub ↗`).
5. **`AboutSection` (`#about`):**
   - 2-column layout: Avatar (`/images/avatar.jpg`, `rounded-2xl`, `grayscale hover:grayscale-0 transition`) + Monospace `Quick Facts` card on one side; personal & technical story paragraphs on the other.
6. **`ExperienceList` (`#experience`):**
   - Clean 2-row list highlighting **IEEE Sohag Student Branch** and **Cipher Team** to build client trust.
7. **`CurvedFooter` (`#contact`):**
   - Curved SVG top divider + `"Let's build something together"` CTA + 1-click **Copy Email** button (with Toast feedback) + **LinkedIn** and **GitHub** links.

### Case Study Page (`/[locale]/work/[slug]`)
1. **Case Study Hero:** Title, subtitle, 3-column Metadata bar (`Role`, `Timeline & Award`, `Tech Stack`), and action links (`Live Demo ↗`, `GitHub Repo ↗`).
2. **Hero Media Frame:** Browser mockup frame displaying `/images/terramatch/hero-3d-globe.webp`.
3. **Challenge & Solution:** 2-column breakdown of the problem and architectural solution.
4. **Engineering Highlights:** 4 structured cards detailing the hardest 48-hour engineering challenges.
5. **Visual Showcase:** Alternating media blocks for `/images/terramatch/topo-thermal-modes.webp` and `/images/terramatch/isru-report-modal.webp`.
6. **Footer CTA:** Back to Home link + Freelance project inquiry CTA.

---

## 6. Command Palette (`⌘K`) Specification
- **Library:** `cmdk` + Framer Motion (`<AnimatePresence>`).
- **Triggers:** `Cmd + K` (Mac), `Ctrl + K` (Windows), or clicking `[ ⌘K ]` in `TelemetryBar`.
- **Navigation:** `↑` / `↓`, `Enter`, `Esc`, click-outside close, instant bilingual search, full RTL/LTR support.
- **Command Groups (3 Groups):**
  1. **Quick Actions:**
     - `Copy Email` / `نسخ البريد الإلكتروني` → Copies `mahmoud.abd.elzaher2006@gmail.com` + shows 2.5s Toast (`Email copied!` / `تم نسخ الإيميل`).
     - `Switch to Arabic / English` / `تبديل اللغة (EN / عربي)` → Toggles locale & `dir` immediately.
     - `Start a Project` / `ابدأ مشروعك` → Smooth scrolls to `#contact`.
  2. **Navigation:**
     - `Services` / `الخدمات` → Smooth scrolls to `#services`.
     - `Featured Work: TerraMatch` / `المشروع الرئيسي: TerraMatch` → Navigates to `/work/terramatch`.
     - `About Me` / `عنّي` → Smooth scrolls to `#about`.
     - `Experience` / `الخبرة` → Smooth scrolls to `#experience`.
  3. **External Links:**
     - `GitHub Profile` / `حساب GitHub` → Opens `https://github.com/mahmoud4561` in new tab.
     - `LinkedIn Profile` / `حساب LinkedIn` → Opens `https://www.linkedin.com/in/mahmoud-ahmed-frontend/` in new tab.
     - `TerraMatch Live Demo` / `معاينة TerraMatch المباشرة` → Opens `liveUrl` in new tab *(rendered only if `liveUrl` is non-empty)*.

---

## 7. Assets & Image Rules
- **NEVER** use external placeholder URLs (Unsplash, Pexels, placehold.co). Use **ONLY** local paths under `/public/images/...`.
- Wrap every `next/image` inside a relative container with an explicit Tailwind `aspect-*` class and `fill` + `object-cover` to prevent CLS.
- Implement `<SafeImage />`: if a local file is missing during initial development, gracefully render a styled dark fallback (`bg-[#111827] border border-white/10`) showing the `alt` text and expected filename in `JetBrains Mono` instead of a broken image icon.

| Local Path (`src`) | Usage | Aspect Ratio | Recommended Size | Notes |
| :--- | :--- | :--- | :--- | :--- |
| `/images/avatar.jpg` | `AboutSection` | `aspect-[4/5]` | `800 × 1000` | `object-cover object-top` + `grayscale hover:grayscale-0` |
| `/images/terramatch/cover.webp` | `FlagshipProject` | `aspect-[16/10]` | `1600 × 1000` | `priority` |
| `/images/terramatch/hero-3d-globe.webp` | Case Study Hero | `aspect-video` | `1920 × 1080` | `priority`, inside Browser Mockup |
| `/images/terramatch/topo-thermal-modes.webp` | Case Study Media 1 | `aspect-video` | `1920 × 1080` | `loading="lazy"` |
| `/images/terramatch/isru-report-modal.webp` | Case Study Media 2 | `aspect-video` | `1920 × 1080` | `loading="lazy"` |
| `/og-image.png` | `layout.tsx` Metadata | `1.91:1` | `1200 × 630` | OpenGraph social preview |

---

## 8. Motion Choreography & Performance Rules
**Strict Rule:** Never animate the same DOM element with both GSAP and Framer Motion. Animate GPU-composited properties (`transform`, `opacity`) only.

1. **GSAP (`@gsap/react` `useGSAP` + `ScrollTrigger`):**
   - **Hero Text Reveal:** Staggered entrance (`y: 24 -> 0`, `opacity: 0 -> 1`, `stagger: 0.08`) on mount without blocking LCP.
   - **Scroll-Triggered Staggers:** Reveal cards in `ServicesGrid`, `FlagshipProject`, `AboutSection`, and `ExperienceList` (`start: "top 85%"`, `once: true`).
   - **CurvedFooter SVG Scrub:** Smoothly flatten/morph top curved SVG divider on scroll (`scrub: 1`).
   - **Cleanup:** Always scope animations inside `useGSAP({ scope: containerRef })`.
2. **Framer Motion (`framer-motion`):**
   - **CommandPalette (`⌘K`):** Backdrop fade + modal scale/opacity inside `<AnimatePresence>`.
   - **Language Switcher:** Shared-element active pill using `layoutId="active-locale-pill"`.
   - **Micro-Interactions:** Subtle `whileHover` / `whileTap` on buttons, links, and Toast notification.
3. **Unified Motion Tokens:**
   - **GSAP Default:** `duration: 0.6`, `ease: "power3.out"`.
   - **Framer Motion Default:** `transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}` (UI/Modals) and `type: "spring", stiffness: 380, damping: 30` (`layoutId` pill).
4. **Accessibility & Device Guardrails:**
   - Respect `prefers-reduced-motion: reduce` via `gsap.matchMedia()` and `<MotionConfig reducedMotion="user">`.
   - Disable `CursorSpotlight` on touch devices (`@media (hover: hover) and (pointer: fine)`).

---

## 9. Responsive & Mobile Edge-Case Rules
- **Global Layout Rhythm:** Every section MUST use `max-w-5xl mx-auto px-4 sm:px-6` and vertical spacing `py-20 md:py-28`.
- **Zero Horizontal Overflow:** Use `overflow-x-clip` on the root wrapper (not `overflow-x-hidden`, preserving sticky elements & ScrollTrigger). Must pass cleanly at `375px` in both LTR and RTL.
- **`TelemetryBar` on Mobile (`375px`):**
  - Sohag Clock: `hidden sm:flex`.
  - Availability Badge: Keep pulsing green dot; use concise label (`Available` / `متاح`) on extra-small screens.
  - `⌘K` Trigger: Icon-only (`w-8 h-8`) on mobile; show `⌘K` text on `sm:inline`.
  - Language Switcher: Compact and always visible (`text-xs px-2 py-1`).
- **Mobile Stacking:**
  - **Hero:** Fluid heading (`text-3xl sm:text-5xl md:text-6xl`), `flex-wrap gap-3` CTAs.
  - **`ServicesGrid`:** `grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6`.
  - **`FlagshipProject`:** `grid-cols-1 lg:grid-cols-2` with Media Preview first on mobile.
  - **`AboutSection`:** `grid-cols-1 md:grid-cols-12`; cap Avatar width on mobile (`max-w-[260px] mx-auto md:max-w-none`).
  - **`CommandPalette`:** Position near top on mobile (`top-[12%]`, `w-[calc(100%-2rem)] max-w-lg`) so the virtual keyboard doesn't cover the input.
  - **Touch Targets:** Minimum `40px–44px` tap area for all interactive elements.

---

## 10. Complete Bilingual Data Payloads (EN & AR)

### `src/data/profile.ts`
```typescript
export type LocalizedText = { en: string; ar: string };

export const profile = {
  fullName: { en: "Mahmoud Abdelzaher", ar: "محمود عبدالظاهر" },
  monogram: "MA",
  role: { en: "Front-End Developer", ar: "مطور واجهات أمامية (Front-End)" },
  tagline: {
    en: "I build fast, responsive, and interactive web applications using React, Tailwind CSS, and modern motion design.",
    ar: "أبني مواقع وتطبيقات ويب سريعة، متجاوبة، وتفاعلية باستخدام React وTailwind CSS وتجارب حركة سلسة.",
  },
  location: {
    city: { en: "Sohag, Egypt", ar: "سوهاج، مصر" },
    timezone: "Africa/Cairo",
  },
  availability: {
    status: "AVAILABLE" as const,
    label: { en: "Available for Freelance", ar: "متاح لمشاريع الفريلانس" },
    shortLabel: { en: "Available", ar: "متاح" },
  },
  contact: {
    email: "mahmoud.abd.elzaher2006@gmail.com",
    linkedin: "https://www.linkedin.com/in/mahmoud-ahmed-frontend/",
    github: "https://github.com/mahmoud4561",
  },
};
```

### `src/data/experience.ts`
```typescript
import { LocalizedText } from "./profile";

export const services: Array<{ title: LocalizedText; description: LocalizedText }> = [
  {
    title: { en: "High-Converting Landing Pages", ar: "صفحات هبوط احترافية" },
    description: {
      en: "Fast, SEO-friendly landing pages with smooth GSAP/Framer Motion animations designed to convert visitors into clients.",
      ar: "صفحات هبوط سريعة وصديقة لمحركات البحث مع حركات سلسة مصممة لتحويل الزوار إلى عملاء.",
    },
  },
  {
    title: { en: "React & Next.js Web Apps", ar: "تطبيقات ويب بـ React و Next.js" },
    description: {
      en: "Scalable, responsive dashboards, digital menus, and custom web interfaces with clean component architecture.",
      ar: "لوحات تحكم، قوائم طعام إلكترونية، وواجهات ويب متجاوبة وقابلة للتوسع بكود نظيف.",
    },
  },
  {
    title: { en: "Figma to Code", ar: "تحويل التصميمات إلى كود" },
    description: {
      en: "Pixel-accurate implementation of UI/UX designs into clean, maintainable Tailwind CSS & TypeScript code.",
      ar: "تحويل تصميمات Figma بدقة عالية إلى كود Tailwind CSS وTypeScript نظيف وسهل التعديل.",
    },
  },
];

export const experiences = [
  {
    id: "ieee-sohag",
    organization: "IEEE Sohag Student Branch",
    role: { en: "Head of Front-End", ar: "رئيس لجنة الـ Front-End" },
    period: { en: "2026 – Present", ar: "2026 – الآن" },
    summary: {
      en: "Leading the Front-End technical track for ~40 students, structuring learning roadmaps, code reviews, and hands-on team workflows.",
      ar: "قيادة المسار التقني للـ Front-End لحوالي 40 طالباً، وتنظيم خطط التعلم ومراجعة الكود وإدارة فرق العمل.",
    },
  },
  {
    id: "cipher-team",
    organization: "Cipher Team",
    role: { en: "Front-End Instructor", ar: "مدرب واجهات أمامية (Front-End)" },
    period: { en: "2026 – Present", ar: "2026 – الآن" },
    summary: {
      en: "Teaching HTML, CSS, JavaScript, and responsive web development fundamentals through practical, project-based sessions.",
      ar: "تدريس أساسيات HTML وCSS وJavaScript وتطوير الويب المتجاوب عبر جلسات عملية قائمة على المشاريع.",
    },
  },
];
```

### `src/data/about.ts`
```typescript
import { LocalizedText } from "./profile";

export const aboutData = {
  heading: { en: "Beyond the Code", ar: "أكتر من مجرد كود" },
  avatarPath: "/images/avatar.jpg",
  paragraphs: [
    {
      en: "I'm Mahmoud, a 20-year-old Front-End Developer and Statistics & Computer Science student at Sohag University. I care deeply about how interfaces feel—not just how they look, but how fast they respond and how naturally a user moves through them.",
      ar: "أنا محمود، مطور واجهات أمامية (Front-End) وطالب في الفرقة الثالثة قسم إحصاء وبرمجة بكلية العلوم، جامعة سوهاج. بهتم جداً بإحساس المستخدم وهو بيتعامل مع الموقع—مش بس الشكل الخارجي، لكن سرعة الاستجابة وسلاسة الحركة في كل تفصيلة.",
    },
    {
      en: "Outside of VS Code, I spend a lot of time sketching and studying visual composition—a habit that directly shapes how I approach spacing, typography, and motion on the web. When I'm taking a break from screens, you'll probably find me playing a quick game of chess, watching anime, or listening to music while figuring out the next UI idea.",
      ar: "بره الكود، بحب الرسم والتخطيط ودراسة التكوين البصري، ودي عادة فرقت معايا جداً في طريقة تعاملي مع المسافات، الخطوط، والحركة في تصميم الواجهات. وفي أوقات الراحة، غالباً هتلاقيني بلعب شطرنج، بتابع أنمي، أو بسمع مزيكا وأنا برتب فكرة التصميم اللي جاية.",
    },
    {
      en: "I also enjoy building communities and simplifying complex concepts—whether I'm leading the Front-End track at IEEE Sohag Student Branch or teaching web fundamentals at Cipher Team.",
      ar: "وكمان بستمتع بتبسيط المفاهيم التقنية وبناء المجتمعات الطلابية، سواء من خلال قيادة مسار الـ Front-End في فرع IEEE بجامعة سوهاج، أو تدريس أساسيات الويب للمبتدئين في تيم سايفر.",
    },
  ] as LocalizedText[],
  quickFacts: [
    { label: { en: "Based in", ar: "المكان" }, value: { en: "Sohag, Egypt", ar: "سوهاج، مصر" } },
    { label: { en: "Studying", ar: "الدراسة" }, value: { en: "Statistics & CS (Year 3)", ar: "إحصاء وبرمجة (الفرقة الثالثة)" } },
    { label: { en: "Off-screen", ar: "بره الكود" }, value: { en: "Sketching, Chess & Anime", ar: "الرسم، الشطرنج، والأنمي" } },
    { label: { en: "Focus", ar: "التركيز الحالي" }, value: { en: "React, Next.js & Motion UI", ar: "React و Next.js وتجارب الحركة" } },
  ],
};
```

### `src/data/projects.ts` (Includes TerraMatch Case Study)
```typescript
import { LocalizedText } from "./profile";

export const projects = [
  {
    id: "terramatch",
    slug: "terramatch",
    title: "TerraMatch",
    subtitle: {
      en: "Planetary Analog Exploration & Telemetry Platform",
      ar: "منصة استكشاف ومطابقة النظائر الكوكبية والقياس عن بُعد",
    },
    year: 2026,
    featured: true,
    coverImage: "/images/terramatch/cover.webp",
    role: {
      en: "Front-End Developer (Team Astronative)",
      ar: "مطور واجهات أمامية (فريق Astronative)",
    },
    timeline: {
      en: "48 Hours • NASA Space Apps 2026",
      ar: "48 ساعة • هاكاثون NASA Space Apps 2026",
    },
    summary: {
      en: "An interactive planetary analog mapping platform built in 48 hours for NASA Space Apps 2026. Features an HTML5 Canvas 3D globe, dynamic filtering across 20 Earth-Moon/Mars analog sites, side-by-side comparison, and CSV telemetry export.",
      ar: "منصة ويب تفاعلية لمقارنة المواقع الأرضية المشابهة للقمر والمريخ، بُنيت في 48 ساعة خلال هاكاثون NASA Space Apps 2026. تضم مجسماً ثلاثي الأبعاد للكرة الأرضية بـ HTML5 Canvas، فلترة ديناميكية لـ 20 موقعاً، أداة مقارنة، وتصدير بيانات CSV.",
    },
    techStack: [
      "React 18",
      "Vite",
      "Tailwind CSS",
      "Framer Motion",
      "D3-Geo & TopoJSON",
      "HTML5 Canvas",
      "Recharts",
      "Web Audio API",
    ],
    repoUrl: "https://github.com/mahmoud4561/terramatch",
    liveUrl: "", // TODO: Add Vercel deployment URL
    metrics: [
      { label: { en: "Award", ar: "الجائزة" }, value: "Galactic Problem Solver" },
      { label: { en: "Build Time", ar: "مدة البناء" }, value: "48 Hours" },
      { label: { en: "Analog Sites", ar: "المواقع المدمجة" }, value: "20+ Sites" },
    ],
    caseStudy: {
      problem: {
        en: "Deep-space missions (Mars rovers & Artemis lunar bases) require rigorous Earth testing at extreme terrestrial analog sites. However, comparing 20 global sites against Mars/Moon baselines and satellite telemetry from 4 space agencies (NASA, CSA, ESA, JAXA) was fragmented and lacked a fast, interactive visual tool.",
        ar: "تتطلب مهام استكشاف القمر والمريخ اختبارات دقيقة في بيئات أرضية مشابهة (Terrestrial Analogs)، لكن مقارنة 20 موقعاً عالمياً ببيانات وكالات الفضاء الأربع (NASA, CSA, ESA, JAXA) كانت متفرقة وتفتقر لأداة بصرية تفاعلية سريعة.",
      },
      solution: {
        en: "Built a full-viewport, 60 FPS orbital cartography web app in 48 hours. It unifies 20 real analog sites (Atacama, Haughton Crater, Mauna Loa, etc.), multimodal 2D/3D maps, calibrated similarity scoring, ISRU spectral reports, and 1-click CSV telemetry export.",
        ar: "بنيت تطبيق ويب تفاعلي للخرائط المدارية بسرعة 60 إطاراً في الثانية خلال 48 ساعة. يجمع التطبيق 20 موقعاً حقيقياً (مثل أتاكاما وهوتون ومونا لوا) مع خرائط 2D/3D متعددة الأوضاع، خوارزمية تطابق معايرة، تقارير موارد ISRU، وتصدير فوري لملفات CSV.",
      },
      engineeringChallenges: [
        {
          title: {
            en: "60 FPS 3D Globe Without Three.js",
            ar: "كرة أرضية 3D بسرعة 60 FPS بدون Three.js",
          },
          detail: {
            en: "Engineered a custom <GlobeCanvas /> using raw HTML5 Canvas 2D Context and d3.geoOrthographic() math instead of heavy WebGL libraries—supporting smooth drag yaw/pitch rotation, atmospheric glow, and procedural clouds with zero bundle bloat.",
            ar: "برمجة محرك كرة ثلاثية الأبعاد عبر HTML5 Canvas وحسابات d3.geoOrthographic() بدلاً من المكتبات الثقيلة مثل Three.js، مع دعم الدوران الحر بالسحب وتأثير الغلاف الجوي والسحب المتحركة بدون إبطاء المتصفح.",
          },
        },
        {
          title: {
            en: "Multimodal 2D Cartography & SRTM Topo Layer",
            ar: "خرائط 2D متعددة الأوضاع وطبقة تضاريس SRTM",
          },
          detail: {
            en: "Implemented D3-Geo (NaturalEarth1) with world-atlas TopoJSON, 1.0x–6.0x zoom/pan, inverse stroke scaling (0.55 / scale) to keep borders sharp, Thermal IR radar sweep, and geodesic contour rings via d3.geoCircle() showing real NASA SRTM elevations (+4,520m Ladakh to -86m Badwater Basin).",
            ar: "بناء خريطة تفاعلية بـ D3-Geo وTopoJSON تدعم التكبير حتى 6x مع تحجيم عكسي للحدود لمنع تشوهها، بالإضافة لوضع المسح الحراري (Thermal IR) وحلقات كنتور جيوديسية حقيقية بـ d3.geoCircle() تعرض ارتفاعات NASA SRTM الفعلية.",
          },
        },
        {
          title: {
            en: "Weighted Matching & ISRU Spectral Analytics",
            ar: "خوارزمية التطابق المعايرة وتقارير الموارد (ISRU)",
          },
          detail: {
            en: "Solved flat 100% Earth-baseline scores with a weighted calibration formula (45% geology, 25% climate, 30% terrain). Built an analytical modal using Recharts (5-axis Radar + 400nm–2500nm NIR Spectral Absorption curves) and a client-side Blob CSV exporter.",
            ar: "حل مشكلة التطابق الثابت عبر خوارزمية موزونة (45% جيولوجيا، 25% مناخ، 30% تضاريس)، مع نافذة تحليلية تضم مخططات Recharts (رادار 5 محاور ومنحنى الامتصاص الطيفي) وتصدير CSV مباشر من المتصفح.",
          },
        },
        {
          title: {
            en: "Zero-Asset Audio & Offline Turnkey Build",
            ar: "مؤثرات صوتية بلا ملفات ونسخة Offline للتحكيم",
          },
          detail: {
            en: "Synthesized HUD clicks, radar beeps, and target-lock sounds natively using the Web Audio API (zero external MP3/WAV files), and shipped a standalone index.html prototype for zero-setup offline hackathon judging.",
            ar: "توليد أصوات الواجهة والرادار برمجياً عبر Web Audio API بدون تحميل أي ملفات صوتية خارجية، مع توفير نسخة index.html مستقلة تعمل فوراً بدون إنترنت أو خادم محلي أثناء تحكيم الهاكاثون.",
          },
        },
      ],
      mediaSlots: [
        {
          id: "hero-globe",
          src: "/images/terramatch/hero-3d-globe.webp",
          caption: {
            en: "Interactive HTML5 Canvas 3D Globe & Mission Control HUD",
            ar: "الكرة الأرضية التفاعلية بـ HTML5 Canvas وواجهة التحكم",
          },
        },
        {
          id: "topo-thermal",
          src: "/images/terramatch/topo-thermal-modes.webp",
          caption: {
            en: "SRTM Topographic DEM Layer with Geodesic Contours & Thermal IR Mode",
            ar: "طبقة التضاريس الطوبوغرافية SRTM مع حلقات الكنتور ووضع المسح الحراري",
          },
        },
        {
          id: "isru-modal",
          src: "/images/terramatch/isru-report-modal.webp",
          caption: {
            en: "ISRU Resources Report: Multi-Axis Radar, Spectral Curve & 4-Agency Citations",
            ar: "تقرير موارد ISRU: المخطط الراداري، المنحنى الطيفي، وتوثيق وكالات الفضاء الأربع",
          },
        },
      ],
    },
  },
];
```