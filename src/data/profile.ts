export type Locale = 'en' | 'ar';
export type LocalizedText = { en: string; ar: string };

export const POSTER_ASSET_PATH =
  '/assets/aistudio/Gemini_Generated_Image_5gkagm5gkagm5gka_7e0e1eb0.png';

export const profile = {
  fullName: { en: 'Mahmoud Abdelzaher', ar: 'محمود عبدالظاهر' },
  monogram: 'MA',
  year: '2026',
  role: { en: 'Front-End Developer', ar: 'مطور واجهات أمامية (Front-End)' },
  heroHeadline: {
    en: 'Design That Inspires. Code That Performs.',
    ar: 'تصميم يُلهم. كود يُتقن الأداء.',
  },
  heroMasthead: {
    en: 'PORTFOLIO',
    ar: 'معرض الأعمال',
  },
  tagline: {
    en: 'I build fast, responsive, and interactive web applications using React, Tailwind CSS, and modern motion design.',
    ar: 'أبني مواقع وتطبيقات ويب سريعة، متجاوبة، وتفاعلية باستخدام React وTailwind CSS وتجارب حركة سلسة.',
  },
  location: {
    city: { en: 'Sohag, Egypt', ar: 'سوهاج، مصر' },
    availabilityNote: {
      en: 'Based in Sohag, Egypt · Available Worldwide',
      ar: 'مقيم في سوهاج، مصر · متاح للعمل عالمياً',
    },
    timezone: 'Africa/Cairo',
  },
  availability: {
    status: 'AVAILABLE' as const,
    label: { en: 'Available for Freelance', ar: 'متاح لمشاريع الفريلانس' },
    shortLabel: { en: 'Available', ar: 'متاح' },
  },
  contact: {
    email: 'mahmoud.abd.elzaher2006@gmail.com',
    linkedin: 'https://www.linkedin.com/in/mahmoud-ahmed-frontend/',
    github: 'https://github.com/mahmoud4561',
  },
  ui: {
    nav: {
      work: { en: 'Work', ar: 'الأعمال' },
      services: { en: 'Services', ar: 'الخدمات' },
      about: { en: 'About', ar: 'عنّي' },
      experience: { en: 'Experience', ar: 'الخبرة' },
      contact: { en: 'Contact', ar: 'تواصل' },
    },
    hero: {
      startProject: { en: 'Start a Project', ar: 'ابدأ مشروعك' },
      viewWork: { en: 'View Work', ar: 'استعرض الأعمال' },
      commandHint: { en: 'Quick Menu', ar: 'القائمة السريعة' },
    },
    toc: {
      title: { en: 'Table of Contents', ar: 'فهرس الموقع' },
      subtitle: {
        en: 'Explore my work, craft, and process that turn concepts into fast, memorable web interfaces.',
        ar: 'استكشف أعمالي ومهاراتي ومنهجيتي في تحويل الأفكار إلى واجهات ويب سريعة ولا تُنسى.',
      },
      items: [
        { num: '01', href: '#work', label: { en: 'Selected Work', ar: 'المشروع الرئيسي' } },
        { num: '02', href: '#services', label: { en: 'Freelance Services', ar: 'خدمات الفريلانس' } },
        { num: '03', href: '#skills', label: { en: 'Skills & Stack', ar: 'المهارات والأدوات' } },
        { num: '04', href: '#about', label: { en: 'About Me', ar: 'عنّي' } },
        { num: '05', href: '#experience', label: { en: 'Experience', ar: 'الخبرة القيادية' } },
        { num: '06', href: '#contact', label: { en: 'Contact', ar: 'التواصل' } },
      ],
    },
    footer: {
      headlineTop: { en: "LET'S CREATE", ar: 'لنصنع معاً' },
      headlineBottom: { en: 'SOMETHING AMAZING', ar: 'شيئاً استثنائياً' },
      subcopy: {
        en: "Have a landing page, web app, or Figma design ready to ship? Let's build something fast and refined together.",
        ar: 'لديك صفحة هبوط أو تطبيق ويب أو تصميم Figma جاهز للتنفيذ؟ لنبنِ معاً تجربة سريعة ومتقنة.',
      },
      copyEmail: { en: 'Copy Email', ar: 'نسخ البريد الإلكتروني' },
      sendEmail: { en: 'Send Email', ar: 'إرسال بريد' },
      copiedToast: { en: 'Email copied to clipboard', ar: 'تم نسخ البريد الإلكتروني' },
      connectLabel: { en: "Let's Connect", ar: 'روابط التواصل' },
      copyright: {
        en: '© 2026 Mahmoud Abdelzaher. All rights reserved.',
        ar: '© 2026 محمود عبدالظاهر. جميع الحقوق محفوظة.',
      },
    },
  },
};
