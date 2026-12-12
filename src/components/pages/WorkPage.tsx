import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight, Download, ExternalLink, Github } from 'lucide-react';
import type { Locale } from '../../data/profile';
import { analogSites, projects } from '../../data/projects';
import {
  buildTelemetryCsv,
  calculateWeightedSimilarity,
  filterAndSortAnalogSites,
  type AnalogSortKey,
  type PageRoute,
  type TargetBodyFilter,
} from '../../utils/portfolioLogic';
import { EditorialStar } from '../common/BrandMarks';
import { OrbitalGlobePreview } from '../terramatch/TerraMatchVisuals';
import { CurvedFooter } from '../layout/CurvedFooter';

interface WorkPageProps {
  locale: Locale;
  onNavigate: (route: PageRoute) => void;
  onCopyEmail: () => void;
  onShowToast: (message: string) => void;
}

const ENGINEERING_STANDARDS = [
  {
    num: '01',
    title: { en: 'Instant First Paint (LCP < 1.5s)', ar: 'عرض فوري وسرعة تحميل (LCP < 1.5s)' },
    detail: {
      en: 'Static-first delivery with zero blocking preloaders so hero typography and flagship visuals appear immediately.',
      ar: 'توليد ثابت وأداء فوري بدون شاشات انتظار تعيق ظهور العنوان والمحتوى الرئيسي.',
    },
  },
  {
    num: '02',
    title: { en: '60 FPS GPU-Composited Motion', ar: 'حركات 60 FPS بسلاسة عالية' },
    detail: {
      en: 'Only transform and opacity are animated, paired with prefers-reduced-motion compliance across every interaction.',
      ar: 'تحريك خصائص transform وopacity فقط مع احترام كامل لإعدادات تقليل الحركة.',
    },
  },
  {
    num: '03',
    title: { en: 'Logical LTR & RTL Mirroring', ar: 'دعم كامل للعربية والإنجليزية (RTL/LTR)' },
    detail: {
      en: 'Strict Tailwind logical properties (ms-*, pe-*, start-*, end-*) keep English and Arabic layouts structurally identical.',
      ar: 'استخدام خصائص Tailwind المنطقية لضمان انعكاس متقن للواجهة بين العربية والإنجليزية.',
    },
  },
];

export function WorkPage({
  locale,
  onNavigate,
  onCopyEmail,
  onShowToast,
}: WorkPageProps) {
  const isRtl = locale === 'ar';
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;
  const flagship = projects[0];

  const [targetFilter, setTargetFilter] = useState<TargetBodyFilter>('All');
  const [sortBy, setSortBy] = useState<AnalogSortKey>('similarity');
  const [compareIds, setCompareIds] = useState<[string, string]>([
    analogSites[0].id,
    analogSites[1].id,
  ]);

  const visibleSites = useMemo(
    () => filterAndSortAnalogSites(analogSites, targetFilter, sortBy),
    [targetFilter, sortBy]
  );

  const siteA =
    analogSites.find((s) => s.id === compareIds[0]) ?? analogSites[0];
  const siteB =
    analogSites.find((s) => s.id === compareIds[1]) ?? analogSites[1];

  const handleToggleCompare = (siteId: string) => {
    setCompareIds((prev) => {
      if (prev[0] === siteId || prev[1] === siteId) return prev;
      return [prev[1], siteId];
    });
  };

  const handleExportCsv = () => {
    const csv = buildTelemetryCsv(visibleSites);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'terramatch-filtered-telemetry.csv';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    onShowToast(
      locale === 'ar'
        ? 'تم تصدير بيانات المواقع بصيغة CSV'
        : 'Filtered telemetry CSV exported'
    );
  };

  return (
    <div>
      <section className="mx-auto max-w-6xl px-4 pb-12 pt-10 sm:px-6 md:pt-14">
        {/* Editorial Page Header */}
        <motion.header
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12 border-b border-[#D8BC8E]/18 pb-7"
        >
          <p className="mb-2.5 font-mono text-xs text-[#D8BC8E]">
            {locale === 'ar' ? '01 · الأعمال ودراسات الحالة' : '01 · Selected Work & Case Studies'}
          </p>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h1
              className={`font-display-editorial font-bold text-[#F5EFE4] [text-wrap:balance] ${
                isRtl ? 'text-4xl sm:text-5xl' : 'text-5xl sm:text-6xl tracking-wide'
              }`}
            >
              <span>{locale === 'ar' ? 'معرض الأعمال' : 'SELECTED WORK'}</span>
              <EditorialStar className="ms-3 inline-block h-5 w-5 align-middle text-[#D8BC8E]" />
            </h1>
            <p className="max-w-md text-sm leading-relaxed text-[#A49B8E]">
              {locale === 'ar'
                ? 'تركيز عميق على جودة الهندسة الأمامية والأداء الفعلي—بدءاً بالمشروع الرئيسي الفائز في NASA Space Apps 2026.'
                : 'Deep front-end engineering craft led by our NASA Space Apps 2026 flagship platform—built for 60 FPS interactivity and clean architecture.'}
            </p>
          </div>
        </motion.header>

        {/* Flagship Project Full Showcase */}
        <motion.article
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14 overflow-hidden rounded-2xl border border-[#D8BC8E]/22 bg-[#12110F] p-5 sm:p-8"
        >
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <OrbitalGlobePreview
                locale={locale}
                interactive
                selectedSiteId={siteA.id}
                onSelectSite={(id) => handleToggleCompare(id)}
                onExportCsv={() =>
                  onShowToast(
                    locale === 'ar'
                      ? 'تم تصدير ملف CSV لبيانات المواقع'
                      : 'Telemetry CSV exported'
                  )
                }
              />
            </div>

            <div className="flex flex-col justify-between lg:col-span-6">
              <div>
                <p className="mb-2 font-mono text-xs text-[#D8BC8E]">
                  {flagship.timeline[locale]} · {flagship.role[locale]}
                </p>

                <h2
                  className={`font-display-editorial mb-2 font-bold text-[#F5EFE4] ${
                    isRtl ? 'text-3xl sm:text-4xl' : 'text-4xl sm:text-5xl tracking-wide'
                  }`}
                >
                  {flagship.title}
                </h2>

                <p className="mb-4 text-sm font-medium text-[#D8BC8E]/90">
                  {flagship.subtitle[locale]}
                </p>

                <p className="mb-6 text-sm leading-relaxed text-[#A49B8E] sm:text-[15px]">
                  {flagship.summary[locale]}
                </p>

                <dl className="mb-6 grid grid-cols-3 gap-4 border-y border-[#D8BC8E]/15 py-4">
                  {flagship.metrics.map((metric) => (
                    <div key={metric.label.en}>
                      <dt className="text-[11px] text-[#A49B8E]">
                        {metric.label[locale]}
                      </dt>
                      <dd className="mt-1 font-mono text-xs font-semibold tabular-nums text-[#F5EFE4] sm:text-sm">
                        {metric.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                <p className="mb-7 font-mono text-xs leading-relaxed text-[#A49B8E]">
                  {flagship.techStack.join(' · ')}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    onNavigate({ view: 'case-study', slug: flagship.slug })
                  }
                  className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-lg bg-[#D8BC8E] px-5 py-2.5 text-sm font-semibold text-[#09090A] transition-colors hover:bg-[#E8CFA4] cursor-pointer"
                >
                  <span>
                    {locale === 'ar'
                      ? 'قراءة دراسة الحالة الكاملة'
                      : 'Read Full Case Study'}
                  </span>
                  <ArrowIcon className="h-4 w-4" aria-hidden="true" />
                </button>

                <a
                  href={flagship.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-lg border border-[#D8BC8E]/30 px-5 py-2.5 text-sm font-medium text-[#F5EFE4] transition-colors hover:border-[#D8BC8E] hover:text-[#D8BC8E]"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  <span>GitHub</span>
                </a>

                {flagship.liveUrl && (
                  <a
                    href={flagship.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-1.5 whitespace-nowrap px-3 py-2 text-sm font-medium text-[#D8BC8E] hover:underline"
                  >
                    <span>{locale === 'ar' ? 'معاينة مباشرة' : 'Live Demo'}</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </motion.article>

        {/* Interactive TerraMatch Analog Site Filter & Side-by-Side Comparison */}
        <section
          aria-labelledby="analog-explorer-heading"
          className="mb-14 rounded-2xl border border-[#D8BC8E]/18 bg-[#12110F] p-5 sm:p-8"
        >
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b border-[#D8BC8E]/15 pb-5">
            <div>
              <p className="mb-1.5 font-mono text-xs text-[#D8BC8E]">
                {locale === 'ar'
                  ? 'معاينة تفاعلية من TerraMatch'
                  : 'Interactive TerraMatch Sample'}
              </p>
              <h2
                id="analog-explorer-heading"
                className="text-xl font-semibold text-[#F5EFE4] sm:text-2xl"
              >
                {locale === 'ar'
                  ? 'مقارنة مواقع النظائر الكوكبية وتصدير القياسات'
                  : 'Planetary Analog Comparison & Telemetry'}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {/* Target Body Filter Segmented Control */}
              <div
                role="group"
                aria-label={
                  locale === 'ar' ? 'تصفية حسب الكوكب المستهدف' : 'Filter by target body'
                }
                className="flex items-center gap-1 rounded-lg border border-[#D8BC8E]/20 bg-[#0A0A0B] p-1"
              >
                {(['All', 'Mars', 'Moon'] as const).map((body) => {
                  const active = targetFilter === body;
                  const label =
                    body === 'All'
                      ? locale === 'ar'
                        ? 'الكل'
                        : 'All'
                      : body === 'Mars'
                        ? locale === 'ar'
                          ? 'المريخ'
                          : 'Mars'
                        : locale === 'ar'
                          ? 'القمر'
                          : 'Moon';
                  return (
                    <button
                      key={body}
                      type="button"
                      onClick={() => setTargetFilter(body)}
                      aria-pressed={active}
                      className={`min-h-[34px] whitespace-nowrap rounded-md px-3 py-1 text-xs font-medium transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#D8BC8E] text-[#09090A]'
                          : 'text-[#A49B8E] hover:text-[#F5EFE4]'
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>

              {/* Sort Select */}
              <label htmlFor="analog-sort" className="sr-only">
                {locale === 'ar' ? 'ترتيب المواقع' : 'Sort analog sites'}
              </label>
              <select
                id="analog-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as AnalogSortKey)}
                className="min-h-[40px] rounded-lg border border-[#D8BC8E]/25 bg-[#0A0A0B] px-3 py-1.5 text-xs font-medium text-[#F5EFE4] focus:border-[#D8BC8E] focus:outline-none cursor-pointer"
              >
                <option value="similarity">
                  {locale === 'ar' ? 'الأعلى تطابقاً' : 'Highest Similarity'}
                </option>
                <option value="elevation">
                  {locale === 'ar' ? 'الأعلى ارتفاعاً (SRTM)' : 'Highest Elevation'}
                </option>
                <option value="temp">
                  {locale === 'ar' ? 'الأبرد حرارةً' : 'Coldest Mean Temp'}
                </option>
              </select>

              <button
                type="button"
                onClick={handleExportCsv}
                className="inline-flex min-h-[40px] items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#D8BC8E]/30 px-3.5 py-1.5 text-xs font-medium text-[#D8BC8E] transition-colors hover:border-[#D8BC8E] hover:bg-[#191714] cursor-pointer"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{locale === 'ar' ? 'تصدير CSV' : 'Export CSV'}</span>
              </button>
            </div>
          </div>

          {/* Data Table + Side-by-Side Comparison */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="overflow-x-auto lg:col-span-7">
              <table className="w-full border-collapse text-start text-sm">
                <thead>
                  <tr className="border-b border-[#D8BC8E]/15 font-mono text-[11px] text-[#A49B8E]">
                    <th className="pb-3 pe-4 text-start font-medium">
                      {locale === 'ar' ? 'الموقع' : 'Analog Site'}
                    </th>
                    <th className="pb-3 px-3 text-start font-medium">
                      {locale === 'ar' ? 'الهدف' : 'Target'}
                    </th>
                    <th className="pb-3 px-3 text-end font-medium">
                      {locale === 'ar' ? 'الارتفاع' : 'Elevation'}
                    </th>
                    <th className="pb-3 ps-3 text-end font-medium">
                      {locale === 'ar' ? 'التطابق' : 'Match'}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#D8BC8E]/10">
                  {visibleSites.map((site) => {
                    const score = calculateWeightedSimilarity(
                      site.geologyScore,
                      site.climateScore,
                      site.terrainScore
                    );
                    const inCompare =
                      compareIds[0] === site.id || compareIds[1] === site.id;
                    return (
                      <tr
                        key={site.id}
                        className={`transition-colors ${
                          inCompare ? 'bg-[#D8BC8E]/8' : 'hover:bg-[#171512]'
                        }`}
                      >
                        <td className="py-3.5 pe-4">
                          <button
                            type="button"
                            onClick={() => handleToggleCompare(site.id)}
                            className="text-start cursor-pointer"
                          >
                            <span className="block font-medium text-[#F5EFE4]">
                              {site.name}
                            </span>
                            <span className="block text-xs text-[#A49B8E]">
                              {site.region[locale]} · {site.agencies.join(' / ')}
                            </span>
                          </button>
                        </td>
                        <td className="px-3 py-3.5 font-mono text-xs text-[#D8BC8E]">
                          {site.targetBody}
                        </td>
                        <td className="px-3 py-3.5 text-end font-mono text-xs tabular-nums text-[#F5EFE4]/85">
                          {site.elevationMeters >= 0
                            ? `+${site.elevationMeters}m`
                            : `${site.elevationMeters}m`}
                        </td>
                        <td className="ps-3 py-3.5 text-end font-mono text-xs font-semibold tabular-nums text-[#D8BC8E]">
                          {score.toFixed(1)}%
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Side-by-Side Site Comparison Panel */}
            <div className="flex flex-col justify-between rounded-xl border border-[#D8BC8E]/15 bg-[#0A0A0B] p-5 lg:col-span-5">
              <div>
                <p className="mb-4 font-mono text-xs text-[#D8BC8E]">
                  {locale === 'ar'
                    ? 'مقارنة جانبية (اختر موقعاً من الجدول)'
                    : 'Side-by-Side Comparison (Click any row)'}
                </p>

                <div className="grid grid-cols-2 gap-4 border-b border-[#D8BC8E]/12 pb-4">
                  {[siteA, siteB].map((site) => (
                    <div key={site.id}>
                      <p className="font-mono text-[11px] text-[#A49B8E]">
                        {site.targetBody}
                      </p>
                      <p className="mt-0.5 text-sm font-semibold text-[#F5EFE4]">
                        {site.name}
                      </p>
                    </div>
                  ))}
                </div>

                <dl className="mt-4 space-y-3 text-xs">
                  {[
                    {
                      label: locale === 'ar' ? 'نسبة التطابق الموزونة' : 'Weighted Match',
                      valA: `${calculateWeightedSimilarity(siteA.geologyScore, siteA.climateScore, siteA.terrainScore).toFixed(1)}%`,
                      valB: `${calculateWeightedSimilarity(siteB.geologyScore, siteB.climateScore, siteB.terrainScore).toFixed(1)}%`,
                    },
                    {
                      label: locale === 'ar' ? 'الجيولوجيا (45%)' : 'Geology (45%)',
                      valA: `${siteA.geologyScore}%`,
                      valB: `${siteB.geologyScore}%`,
                    },
                    {
                      label: locale === 'ar' ? 'المناخ (25%)' : 'Climate (25%)',
                      valA: `${siteA.climateScore}%`,
                      valB: `${siteB.climateScore}%`,
                    },
                    {
                      label: locale === 'ar' ? 'التضاريس (30%)' : 'Terrain (30%)',
                      valA: `${siteA.terrainScore}%`,
                      valB: `${siteB.terrainScore}%`,
                    },
                    {
                      label: locale === 'ar' ? 'متوسط الحرارة' : 'Mean Surface Temp',
                      valA: `${siteA.meanTempC}°C`,
                      valB: `${siteB.meanTempC}°C`,
                    },
                  ].map((row) => (
                    <div
                      key={row.label}
                      className="flex items-center justify-between gap-2 border-b border-[#D8BC8E]/8 pb-2 last:border-b-0 last:pb-0"
                    >
                      <dt className="text-[#A49B8E]">{row.label}</dt>
                      <dd className="flex items-center gap-3 font-mono tabular-nums text-[#F5EFE4]">
                        <span className="text-[#D8BC8E]">{row.valA}</span>
                        <span aria-hidden="true" className="text-[#A49B8E]/50">
                          /
                        </span>
                        <span>{row.valB}</span>
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <button
                type="button"
                onClick={() =>
                  onNavigate({ view: 'case-study', slug: flagship.slug })
                }
                className="mt-5 inline-flex min-h-[40px] w-full items-center justify-center gap-2 rounded-lg border border-[#D8BC8E]/30 px-4 py-2 text-xs font-medium text-[#D8BC8E] transition-colors hover:border-[#D8BC8E] hover:bg-[#141310] cursor-pointer"
              >
                <span>
                  {locale === 'ar'
                    ? 'افتح دراسة الحالة وتقرير ISRU الكامل'
                    : 'Open Full Case Study & ISRU Report'}
                </span>
                <ArrowIcon className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </section>

        {/* Engineering Standards Grid */}
        <section aria-labelledby="engineering-standards-heading">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-[#D8BC8E]/18 pb-4">
            <div>
              <p className="mb-1.5 font-mono text-xs text-[#D8BC8E]">
                {locale === 'ar' ? 'معايير التنفيذ' : 'Delivery Standards'}
              </p>
              <h2
                id="engineering-standards-heading"
                className={`font-display-editorial font-bold text-[#F5EFE4] ${
                  isRtl ? 'text-2xl sm:text-3xl' : 'text-3xl sm:text-4xl tracking-wide'
                }`}
              >
                {locale === 'ar' ? 'كيف أُهندس كل مشروع' : 'HOW EVERY PROJECT SHIPS'}
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onNavigate({ view: 'services' })}
              className="inline-flex min-h-[40px] items-center gap-2 whitespace-nowrap text-sm font-medium text-[#D8BC8E] transition-colors hover:text-[#E8CFA4] cursor-pointer"
            >
              <span>{locale === 'ar' ? 'استكشف خدمات الفريلانس' : 'Explore Services'}</span>
              <ArrowIcon className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {ENGINEERING_STANDARDS.map((item) => (
              <div
                key={item.num}
                className="rounded-2xl border border-[#D8BC8E]/18 bg-[#12110F] p-6"
              >
                <span className="font-display-editorial text-3xl font-bold tabular-nums text-[#D8BC8E]">
                  {item.num}
                </span>
                <h3 className="mt-3 mb-2 text-base font-semibold text-[#F5EFE4]">
                  {item.title[locale]}
                </h3>
                <p className="text-sm leading-relaxed text-[#A49B8E]">
                  {item.detail[locale]}
                </p>
              </div>
            ))}
          </div>
        </section>
      </section>

      <CurvedFooter
        locale={locale}
        onCopyEmail={onCopyEmail}
        onOpenContact={() => onNavigate({ view: 'contact' })}
      />
    </div>
  );
}
