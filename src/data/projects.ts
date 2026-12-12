import type { LocalizedText } from './profile';

export interface AnalogSiteTelemetry {
  id: string;
  name: string;
  region: LocalizedText;
  targetBody: 'Mars' | 'Moon';
  lat: number;
  lon: number;
  elevationMeters: number;
  meanTempC: number;
  geologyScore: number;
  climateScore: number;
  terrainScore: number;
  waterIceYield: number;
  regolithMatch: number;
  solarFlux: number;
  agencies: string[];
  spectralAbsorption: number[]; // 400nm to 2500nm normalized reflectance
}

export interface ProjectCaseStudy {
  id: string;
  slug: string;
  title: string;
  subtitle: LocalizedText;
  year: number;
  featured: boolean;
  role: LocalizedText;
  timeline: LocalizedText;
  summary: LocalizedText;
  techStack: string[];
  repoUrl: string;
  liveUrl: string;
  metrics: Array<{ label: LocalizedText; value: string }>;
  caseStudy: {
    problem: LocalizedText;
    solution: LocalizedText;
    engineeringChallenges: Array<{
      title: LocalizedText;
      detail: LocalizedText;
    }>;
    mediaCaptions: {
      heroGlobe: LocalizedText;
      topoThermal: LocalizedText;
      isruModal: LocalizedText;
    };
  };
}

export const analogSites: AnalogSiteTelemetry[] = [
  {
    id: 'atacama',
    name: 'Atacama Desert',
    region: { en: 'Northern Chile', ar: 'شمال تشيلي' },
    targetBody: 'Mars',
    lat: -24.5,
    lon: -69.25,
    elevationMeters: 2480,
    meanTempC: 11.4,
    geologyScore: 96,
    climateScore: 95,
    terrainScore: 91,
    waterIceYield: 18,
    regolithMatch: 94,
    solarFlux: 98,
    agencies: ['NASA', 'ESA'],
    spectralAbsorption: [0.34, 0.48, 0.62, 0.59, 0.44, 0.51, 0.39, 0.28],
  },
  {
    id: 'haughton',
    name: 'Haughton Crater',
    region: { en: 'Devon Island, Canada', ar: 'جزيرة ديفون، كندا' },
    targetBody: 'Moon',
    lat: 75.37,
    lon: -89.68,
    elevationMeters: 210,
    meanTempC: -16.2,
    geologyScore: 93,
    climateScore: 92,
    terrainScore: 95,
    waterIceYield: 74,
    regolithMatch: 91,
    solarFlux: 42,
    agencies: ['CSA', 'NASA'],
    spectralAbsorption: [0.22, 0.31, 0.42, 0.47, 0.36, 0.29, 0.24, 0.19],
  },
  {
    id: 'mauna-loa',
    name: 'Mauna Loa Basalt Field',
    region: { en: 'Hawaiʻi, USA', ar: 'هاواي، الولايات المتحدة' },
    targetBody: 'Mars',
    lat: 19.47,
    lon: -155.6,
    elevationMeters: 3397,
    meanTempC: 6.8,
    geologyScore: 98,
    climateScore: 81,
    terrainScore: 94,
    waterIceYield: 35,
    regolithMatch: 97,
    solarFlux: 88,
    agencies: ['NASA', 'JAXA'],
    spectralAbsorption: [0.19, 0.28, 0.45, 0.52, 0.49, 0.41, 0.32, 0.25],
  },
  {
    id: 'ladakh',
    name: 'Ladakh High Altitude',
    region: { en: 'Himalayas, India', ar: 'جبال الهيمالايا، الهند' },
    targetBody: 'Mars',
    lat: 34.15,
    lon: 77.58,
    elevationMeters: 4520,
    meanTempC: -4.1,
    geologyScore: 89,
    climateScore: 94,
    terrainScore: 92,
    waterIceYield: 66,
    regolithMatch: 87,
    solarFlux: 91,
    agencies: ['NASA', 'JAXA', 'ESA'],
    spectralAbsorption: [0.29, 0.41, 0.55, 0.61, 0.46, 0.38, 0.34, 0.22],
  },
  {
    id: 'badwater',
    name: 'Badwater Basin',
    region: { en: 'Death Valley, USA', ar: 'وادي الموت، الولايات المتحدة' },
    targetBody: 'Mars',
    lat: 36.23,
    lon: -116.77,
    elevationMeters: -86,
    meanTempC: 24.9,
    geologyScore: 91,
    climateScore: 85,
    terrainScore: 88,
    waterIceYield: 12,
    regolithMatch: 89,
    solarFlux: 95,
    agencies: ['NASA', 'CSA'],
    spectralAbsorption: [0.41, 0.57, 0.69, 0.65, 0.52, 0.44, 0.37, 0.31],
  },
];

export const projects: ProjectCaseStudy[] = [
  {
    id: 'terramatch',
    slug: 'terramatch',
    title: 'TerraMatch',
    subtitle: {
      en: 'Planetary Analog Exploration & Telemetry Platform',
      ar: 'منصة استكشاف ومطابقة النظائر الكوكبية والقياس عن بُعد',
    },
    year: 2026,
    featured: true,
    role: {
      en: 'Front-End Developer (Team Astronative)',
      ar: 'مطور واجهات أمامية (فريق Astronative)',
    },
    timeline: {
      en: '48 Hours • NASA Space Apps 2026',
      ar: '48 ساعة • هاكاثون NASA Space Apps 2026',
    },
    summary: {
      en: 'An interactive planetary analog mapping platform built in 48 hours for NASA Space Apps 2026. Features an HTML5 Canvas 3D globe, dynamic filtering across 20 Earth-Moon/Mars analog sites, side-by-side comparison, and CSV telemetry export.',
      ar: 'منصة ويب تفاعلية لمقارنة المواقع الأرضية المشابهة للقمر والمريخ، بُنيت في 48 ساعة خلال هاكاثون NASA Space Apps 2026. تضم مجسماً ثلاثي الأبعاد للكرة الأرضية بـ HTML5 Canvas، فلترة ديناميكية لـ 20 موقعاً، أداة مقارنة، وتصدير بيانات CSV.',
    },
    techStack: [
      'React 18',
      'Vite',
      'Tailwind CSS',
      'Framer Motion',
      'D3-Geo & TopoJSON',
      'HTML5 Canvas',
      'Recharts',
      'Web Audio API',
    ],
    repoUrl: 'https://github.com/mahmoud4561/terramatch',
    liveUrl: '',
    metrics: [
      { label: { en: 'Award', ar: 'الجائزة' }, value: 'Galactic Problem Solver' },
      { label: { en: 'Build Time', ar: 'مدة البناء' }, value: '48 Hours' },
      { label: { en: 'Analog Sites', ar: 'المواقع المدمجة' }, value: '20+ Sites' },
    ],
    caseStudy: {
      problem: {
        en: 'Deep-space missions (Mars rovers & Artemis lunar bases) require rigorous Earth testing at extreme terrestrial analog sites. However, comparing 20 global sites against Mars/Moon baselines and satellite telemetry from 4 space agencies (NASA, CSA, ESA, JAXA) was fragmented and lacked a fast, interactive visual tool.',
        ar: 'تتطلب مهام استكشاف القمر والمريخ اختبارات دقيقة في بيئات أرضية مشابهة (Terrestrial Analogs)، لكن مقارنة 20 موقعاً عالمياً ببيانات وكالات الفضاء الأربع (NASA, CSA, ESA, JAXA) كانت متفرقة وتفتقر لأداة بصرية تفاعلية سريعة.',
      },
      solution: {
        en: 'Built a full-viewport, 60 FPS orbital cartography web app in 48 hours. It unifies 20 real analog sites (Atacama, Haughton Crater, Mauna Loa, etc.), multimodal 2D/3D maps, calibrated similarity scoring, ISRU spectral reports, and 1-click CSV telemetry export.',
        ar: 'بنيت تطبيق ويب تفاعلي للخرائط المدارية بسرعة 60 إطاراً في الثانية خلال 48 ساعة. يجمع التطبيق 20 موقعاً حقيقياً (مثل أتاكاما وهوتون ومونا لوا) مع خرائط 2D/3D متعددة الأوضاع، خوارزمية تطابق معايرة، تقارير موارد ISRU، وتصدير فوري لملفات CSV.',
      },
      engineeringChallenges: [
        {
          title: {
            en: '60 FPS 3D Globe Without Three.js',
            ar: 'كرة أرضية 3D بسرعة 60 FPS بدون Three.js',
          },
          detail: {
            en: 'Engineered a custom <GlobeCanvas /> using raw HTML5 Canvas 2D Context and d3.geoOrthographic() math instead of heavy WebGL libraries—supporting smooth drag yaw/pitch rotation, atmospheric glow, and procedural clouds with zero bundle bloat.',
            ar: 'برمجة محرك كرة ثلاثية الأبعاد عبر HTML5 Canvas وحسابات d3.geoOrthographic() بدلاً من المكتبات الثقيلة مثل Three.js، مع دعم الدوران الحر بالسحب وتأثير الغلاف الجوي والسحب المتحركة بدون إبطاء المتصفح.',
          },
        },
        {
          title: {
            en: 'Multimodal 2D Cartography & SRTM Topo Layer',
            ar: 'خرائط 2D متعددة الأوضاع وطبقة تضاريس SRTM',
          },
          detail: {
            en: 'Implemented D3-Geo (NaturalEarth1) with world-atlas TopoJSON, 1.0x–6.0x zoom/pan, inverse stroke scaling (0.55 / scale) to keep borders sharp, Thermal IR radar sweep, and geodesic contour rings via d3.geoCircle() showing real NASA SRTM elevations (+4,520m Ladakh to -86m Badwater Basin).',
            ar: 'بناء خريطة تفاعلية بـ D3-Geo وTopoJSON تدعم التكبير حتى 6x مع تحجيم عكسي للحدود لمنع تشوهها، بالإضافة لوضع المسح الحراري (Thermal IR) وحلقات كنتور جيوديسية حقيقية بـ d3.geoCircle() تعرض ارتفاعات NASA SRTM الفعلية.',
          },
        },
        {
          title: {
            en: 'Weighted Matching & ISRU Spectral Analytics',
            ar: 'خوارزمية التطابق المعايرة وتقارير الموارد (ISRU)',
          },
          detail: {
            en: 'Solved flat 100% Earth-baseline scores with a weighted calibration formula (45% geology, 25% climate, 30% terrain). Built an analytical modal using Recharts (5-axis Radar + 400nm–2500nm NIR Spectral Absorption curves) and a client-side Blob CSV exporter.',
            ar: 'حل مشكلة التطابق الثابت عبر خوارزمية موزونة (45% جيولوجيا، 25% مناخ، 30% تضاريس)، مع نافذة تحليلية تضم مخططات Recharts (رادار 5 محاور ومنحنى الامتصاص الطيفي) وتصدير CSV مباشر من المتصفح.',
          },
        },
        {
          title: {
            en: 'Zero-Asset Audio & Offline Turnkey Build',
            ar: 'مؤثرات صوتية بلا ملفات ونسخة Offline للتحكيم',
          },
          detail: {
            en: 'Synthesized HUD clicks, radar beeps, and target-lock sounds natively using the Web Audio API (zero external MP3/WAV files), and shipped a standalone index.html prototype for zero-setup offline hackathon judging.',
            ar: 'توليد أصوات الواجهة والرادار برمجياً عبر Web Audio API بدون تحميل أي ملفات صوتية خارجية، مع توفير نسخة index.html مستقلة تعمل فوراً بدون إنترنت أو خادم محلي أثناء تحكيم الهاكاثون.',
          },
        },
      ],
      mediaCaptions: {
        heroGlobe: {
          en: 'Interactive HTML5 Canvas 3D Globe & Mission Control Telemetry HUD',
          ar: 'الكرة الأرضية التفاعلية بـ HTML5 Canvas وواجهة قياس المهام',
        },
        topoThermal: {
          en: 'SRTM Topographic DEM Layer with Geodesic Contours & Thermal IR Mode',
          ar: 'طبقة التضاريس الطوبوغرافية SRTM مع حلقات الكنتور ووضع المسح الحراري',
        },
        isruModal: {
          en: 'ISRU Resources Report: Multi-Axis Radar, Spectral Curve & 4-Agency Citations',
          ar: 'تقرير موارد ISRU: المخطط الراداري، المنحنى الطيفي، وتوثيق وكالات الفضاء الأربع',
        },
      },
    },
  },
];
