import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import type { Locale } from '../../data/profile';
import { experiences, recognitionMilestones } from '../../data/experience';
import type { PageRoute } from '../../utils/portfolioLogic';
import { EditorialStar } from '../common/BrandMarks';
import { CurvedFooter } from '../layout/CurvedFooter';

interface ExperiencePageProps {
  locale: Locale;
  onNavigate: (route: PageRoute) => void;
  onCopyEmail: () => void;
}

const MENTORSHIP_PILLARS = [
  {
    num: '01',
    title: { en: 'HTML, CSS & JS Foundations', ar: 'أساسيات HTML وCSS وJavaScript' },
    detail: {
      en: 'Hands-on project-based sessions teaching semantic structure, responsive layouts, and clean JavaScript fundamentals.',
      ar: 'جلسات تطبيقية تركز على البنية الدلالية، التجاوب مع جميع الشاشات، وأساسيات JavaScript العملية.',
    },
  },
  {
    num: '02',
    title: { en: 'Roadmaps & Code Reviews', ar: 'خطط التعلم ومراجعة الكود' },
    detail: {
      en: 'Structuring progressive technical tracks for ~40 students with constructive pull-request reviews and team Git discipline.',
      ar: 'بناء مسارات تقنية منظمة لحوالي 40 طالباً مع مراجعات كود عملية وانضباط فرق العمل باستخدام Git.',
    },
  },
  {
    num: '03',
    title: { en: 'Modern React & UI Systems', ar: 'React الحديثة وأنظمة الواجهات' },
    detail: {
      en: 'Bridging fundamentals to production React, Tailwind CSS, and thoughtful interaction choreography.',
      ar: 'الانتقال المنظم من الأساسيات إلى بناء تطبيقات React وTailwind CSS وتجارب تفاعلية متقنة.',
    },
  },
];

export function ExperiencePage({
  locale,
  onNavigate,
  onCopyEmail,
}: ExperiencePageProps) {
  const isRtl = locale === 'ar';
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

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
            {locale === 'ar'
              ? '04 · القيادة والتدريب والإنجازات'
              : '04 · Leadership, Mentorship & Milestones'}
          </p>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h1
              className={`font-display-editorial font-bold text-[#F5EFE4] [text-wrap:balance] ${
                isRtl ? 'text-4xl sm:text-5xl' : 'text-5xl sm:text-6xl tracking-wide'
              }`}
            >
              <span>
                {locale === 'ar' ? 'الخبرة والتأثير' : 'EXPERIENCE & IMPACT'}
              </span>
              <EditorialStar className="ms-3 inline-block h-5 w-5 align-middle text-[#D8BC8E]" />
            </h1>
            <p className="max-w-md text-sm leading-relaxed text-[#A49B8E]">
              {locale === 'ar'
                ? 'قيادة المسارات التقنية وتدريب المطورين الجدد في سوهاج إلى جانب بناء منتجات ويب سريعة ومنافسة عالمياً.'
                : 'Leading front-end student communities, mentoring developers through real code reviews, and building hackathon-winning web platforms.'}
            </p>
          </div>
        </motion.header>

        {/* Active Community & Teaching Roles */}
        <section aria-labelledby="roles-heading" className="mb-16">
          <div className="mb-6 flex items-baseline justify-between gap-4">
            <h2
              id="roles-heading"
              className="font-mono text-xs text-[#D8BC8E]"
            >
              {locale === 'ar'
                ? 'الأدوار القيادية والتدريبية الحالية'
                : 'Leadership & Teaching Roles'}
            </h2>
            <span className="font-mono text-xs tabular-nums text-[#A49B8E]">
              {locale === 'ar' ? '2026 – الآن' : '2026 – Present'}
            </span>
          </div>

          <div className="space-y-6">
            {experiences.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="rounded-2xl border border-[#D8BC8E]/20 bg-[#12110F] p-6 sm:p-8"
              >
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                  <div className="lg:col-span-4">
                    <p className="font-mono text-xs tabular-nums text-[#D8BC8E]">
                      {item.period[locale]}
                    </p>
                    <h3 className="mt-2 text-2xl font-semibold text-[#F5EFE4]">
                      {item.role[locale]}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[#A49B8E]">
                      {item.organization}
                    </p>
                    <p className="mt-4 border-t border-[#D8BC8E]/12 pt-4 font-mono text-xs leading-relaxed text-[#D8BC8E]/85">
                      {item.impact[locale]}
                    </p>
                  </div>

                  <div className="border-t border-[#D8BC8E]/15 pt-6 lg:col-span-8 lg:border-s lg:border-t-0 lg:ps-8 lg:pt-0">
                    <p className="mb-5 text-base leading-relaxed text-[#F5EFE4]/90">
                      {item.summary[locale]}
                    </p>

                    <ul className="space-y-3">
                      {item.highlights.map((bullet, bIdx) => (
                        <li
                          key={bIdx}
                          className="flex items-start gap-3 text-sm leading-relaxed text-[#A49B8E]"
                        >
                          <Check
                            className="mt-1 h-4 w-4 shrink-0 text-[#D8BC8E]"
                            aria-hidden="true"
                          />
                          <span>{bullet[locale]}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        {/* Recognition & Academic Foundation */}
        <section aria-labelledby="milestones-heading" className="mb-16">
          <div className="mb-8 border-b border-[#D8BC8E]/18 pb-4">
            <p className="mb-1.5 font-mono text-xs text-[#D8BC8E]">
              {locale === 'ar'
                ? 'التقدير والمسار الأكاديمي'
                : 'Recognition & Education'}
            </p>
            <h2
              id="milestones-heading"
              className={`font-display-editorial font-bold text-[#F5EFE4] ${
                isRtl ? 'text-2xl sm:text-3xl' : 'text-3xl sm:text-4xl tracking-wide'
              }`}
            >
              {locale === 'ar'
                ? 'الجوائز والدراسة الجامعية'
                : 'HONORS & ACADEMIC TRACK'}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {recognitionMilestones.map((milestone) => (
              <div
                key={milestone.id}
                className="flex flex-col justify-between rounded-2xl border border-[#D8BC8E]/18 bg-[#12110F] p-6 sm:p-8"
              >
                <div>
                  <p className="font-mono text-xs tabular-nums text-[#D8BC8E]">
                    {milestone.year} · {milestone.organization}
                  </p>
                  <h3 className="mt-2.5 mb-3 text-xl font-semibold text-[#F5EFE4]">
                    {milestone.title[locale]}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#A49B8E]">
                    {milestone.summary[locale]}
                  </p>
                </div>

                {milestone.slug && (
                  <div className="mt-6 pt-4 border-t border-[#D8BC8E]/12">
                    <button
                      type="button"
                      onClick={() =>
                        onNavigate({
                          view: 'case-study',
                          slug: milestone.slug!,
                        })
                      }
                      className="inline-flex min-h-[40px] items-center gap-2 whitespace-nowrap text-sm font-medium text-[#D8BC8E] transition-colors hover:text-[#E8CFA4] cursor-pointer"
                    >
                      <span>
                        {locale === 'ar'
                          ? 'اقرأ دراسة حالة TerraMatch'
                          : 'Read TerraMatch Case Study'}
                      </span>
                      <ArrowIcon className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Mentorship & Curriculum Pillars */}
        <section aria-labelledby="mentorship-heading">
          <div className="mb-8 border-b border-[#D8BC8E]/18 pb-4">
            <p className="mb-1.5 font-mono text-xs text-[#D8BC8E]">
              {locale === 'ar' ? 'منهجية التدريب' : 'Curriculum Focus'}
            </p>
            <h2
              id="mentorship-heading"
              className={`font-display-editorial font-bold text-[#F5EFE4] ${
                isRtl ? 'text-2xl sm:text-3xl' : 'text-3xl sm:text-4xl tracking-wide'
              }`}
            >
              {locale === 'ar' ? 'ما أُدرّسه للفرق الطلابية' : 'WHAT I TEACH & REVIEW'}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {MENTORSHIP_PILLARS.map((pillar) => (
              <div
                key={pillar.num}
                className="rounded-2xl border border-[#D8BC8E]/18 bg-[#12110F] p-6"
              >
                <span className="font-display-editorial text-3xl font-bold tabular-nums text-[#D8BC8E]">
                  {pillar.num}
                </span>
                <h3 className="mt-3 mb-2 text-base font-semibold text-[#F5EFE4]">
                  {pillar.title[locale]}
                </h3>
                <p className="text-sm leading-relaxed text-[#A49B8E]">
                  {pillar.detail[locale]}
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
