import { POSTER_ASSET_PATH, type LocalizedText } from './profile';

export const aboutData = {
  sectionKicker: { en: 'About Me', ar: 'عنّي' },
  heading: { en: 'Beyond the Code', ar: 'أكتر من مجرد كود' },
  avatarPath: POSTER_ASSET_PATH,
  paragraphs: [
    {
      en: "I'm Mahmoud, a 20-year-old Front-End Developer and Statistics & Computer Science student at Sohag University. I care deeply about how interfaces feel—not just how they look, but how fast they respond and how naturally a user moves through them.",
      ar: 'أنا محمود، مطور واجهات أمامية (Front-End) وطالب في الفرقة الثالثة قسم إحصاء وبرمجة بكلية العلوم، جامعة سوهاج. بهتم جداً بإحساس المستخدم وهو بيتعامل مع الموقع—مش بس الشكل الخارجي، لكن سرعة الاستجابة وسلاسة الحركة في كل تفصيلة.',
    },
    {
      en: "Outside of VS Code, I spend a lot of time sketching and studying visual composition—a habit that directly shapes how I approach spacing, typography, and motion on the web. When I'm taking a break from screens, you'll probably find me playing a quick game of chess, watching anime, or listening to music while figuring out the next UI idea.",
      ar: 'بره الكود، بحب الرسم والتخطيط ودراسة التكوين البصري، ودي عادة فرقت معايا جداً في طريقة تعاملي مع المسافات، الخطوط، والحركة في تصميم الواجهات. وفي أوقات الراحة، غالباً هتلاقيني بلعب شطرنج، بتابع أنمي، أو بسمع مزيكا وأنا برتب فكرة التصميم اللي جاية.',
    },
    {
      en: "I also enjoy building communities and simplifying complex concepts—whether I'm leading the Front-End track at IEEE Sohag Student Branch or teaching web fundamentals at Cipher Team.",
      ar: 'وكمان بستمتع بتبسيط المفاهيم التقنية وبناء المجتمعات الطلابية، سواء من خلال قيادة مسار الـ Front-End في فرع IEEE بجامعة سوهاج، أو تدريس أساسيات الويب للمبتدئين في تيم سايفر.',
    },
  ] as LocalizedText[],
  quickFactsTitle: { en: 'Quick Facts', ar: 'معلومات سريعة' },
  quickFacts: [
    {
      label: { en: 'Based in', ar: 'المكان' },
      value: { en: 'Sohag, Egypt', ar: 'سوهاج، مصر' },
    },
    {
      label: { en: 'Studying', ar: 'الدراسة' },
      value: { en: 'Statistics & CS (Year 3)', ar: 'إحصاء وبرمجة (الفرقة الثالثة)' },
    },
    {
      label: { en: 'Off-screen', ar: 'بره الكود' },
      value: { en: 'Sketching, Chess & Anime', ar: 'الرسم، الشطرنج، والأنمي' },
    },
    {
      label: { en: 'Focus', ar: 'التركيز الحالي' },
      value: { en: 'React, Next.js & Motion UI', ar: 'React و Next.js وتجارب الحركة' },
    },
  ],
  principles: [
    {
      number: '01',
      title: { en: 'How Interfaces Feel', ar: 'إحساس الواجهة وسرعتها' },
      detail: {
        en: 'Visual polish means little if an interface feels sluggish. I optimize for instant first paint, crisp typography, and responsive micro-interactions that stay out of the user’s way.',
        ar: 'جمال التصميم لا يكتمل بدون سرعة استجابة حقيقية. أركز على التحميل الفوري، وضوح الخطوط، والتفاعلات السلسة التي تخدم المستخدم بشكل طبيعي.',
      },
    },
    {
      number: '02',
      title: { en: 'Composition First', ar: 'التكوين البصري أولاً' },
      detail: {
        en: 'Sketching on paper trains the eye for proportion, contrast, and whitespace. That same discipline guides every grid rhythm, spacing token, and motion curve I ship in code.',
        ar: 'الرسم والتخطيط يدرّب العين على النسب والتباين والفراغات—وهي نفس الدقة التي أطبقها على الشبكات والمسافات ومنحنيات الحركة في الكود.',
      },
    },
    {
      number: '03',
      title: { en: 'Clarity & Community', ar: 'تبسيط المعقد وبناء الفرق' },
      detail: {
        en: 'Mentoring ~40 students at IEEE Sohag SB and teaching at Cipher Team sharpens how I structure codebases: readable, modular, bilingual-ready, and easy for any team to maintain.',
        ar: 'توجيه ~40 طالباً في IEEE سوهاج والتدريس في Cipher Team يجعلني أكتب كوداً واضحاً، منظماً، ومهيأً للعربية والإنجليزية وسهل الصيانة لأي فريق.',
      },
    },
  ],
  offScreen: [
    {
      id: 'sketching',
      title: { en: 'Sketching & Visual Composition', ar: 'الرسم ودراسة التكوين البصري' },
      note: {
        en: 'Studying framing, negative space, and balance on paper before translating ideas to screen.',
        ar: 'دراسة التأطير والفراغ والتوازن على الورق قبل ترجمة الأفكار إلى شاشات تفاعلية.',
      },
    },
    {
      id: 'chess',
      title: { en: 'Chess & Tactical Thinking', ar: 'الشطرنج والتفكير الاستراتيجي' },
      note: {
        en: 'Quick tactical games between coding sessions—rewarding clarity, patience, and thinking two moves ahead.',
        ar: 'مباريات سريعة بين جلسات البرمجة تعزز الصبر والوضوح والتفكير المسبق في هيكلة الحلول.',
      },
    },
    {
      id: 'anime-music',
      title: { en: 'Anime & Music', ar: 'الأنمي والموسيقى' },
      note: {
        en: 'Drawing inspiration from kinetic storytelling, pacing, and atmospheric soundtracks while sketching new UI concepts.',
        ar: 'استلهام الإيقاع والحركة البصرية من السرد الحركي والموسيقى أثناء ترتيب أفكار التصميم القادمة.',
      },
    },
  ],
};
