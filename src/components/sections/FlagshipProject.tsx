import { motion } from 'motion/react';
import { ArrowRight, ArrowLeft, ExternalLink, Github } from 'lucide-react';
import type { Locale } from '../../data/profile';
import { projects } from '../../data/projects';
import { EditorialStar } from '../common/BrandMarks';
import { OrbitalGlobePreview } from '../terramatch/TerraMatchVisuals';

interface FlagshipProjectProps {
  locale: Locale;
  onOpenCaseStudy: (slug: string) => void;
  onViewAllWork?: () => void;
}

export function FlagshipProject({
  locale,
  onOpenCaseStudy,
  onViewAllWork,
}: FlagshipProjectProps) {
  const isRtl = locale === 'ar';
  const flagship = projects[0];
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  return (
    <section
      id="work"
      className="mx-auto max-w-6xl scroll-mt-20 px-4 py-16 sm:px-6 md:py-24"
    >
      {/* Section Header */}
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-[#D8BC8E]/18 pb-5">
        <div>
          <p className="mb-2 text-xs font-medium text-[#D8BC8E]">
            {locale === 'ar' ? '01 · العمل الرئيسي' : '01 · Flagship Case Study'}
          </p>
          <h2
            className={`font-display-editorial flex items-center gap-3 font-bold text-[#F5EFE4] ${
              isRtl ? 'text-3xl sm:text-4xl' : 'text-4xl sm:text-5xl tracking-wide'
            }`}
          >
            <span>{locale === 'ar' ? 'أعمال مختارة' : 'SELECTED WORK'}</span>
            <EditorialStar className="h-4 w-4 text-[#D8BC8E]" />
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <p className="font-mono text-xs text-[#A49B8E]">
            {flagship.timeline[locale]}
          </p>
          {onViewAllWork && (
            <button
              type="button"
              onClick={onViewAllWork}
              className="inline-flex min-h-[36px] items-center gap-1.5 whitespace-nowrap text-xs font-medium text-[#D8BC8E] transition-colors hover:text-[#E8CFA4] cursor-pointer"
            >
              <span>{locale === 'ar' ? 'صفحة الأعمال الكاملة' : 'Explore Work'}</span>
              <ArrowIcon className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* Full-Width 2-Column Editorial Showcase */}
      <motion.article
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="overflow-hidden rounded-2xl border border-[#D8BC8E]/22 bg-[#12110F] p-5 sm:p-8"
      >
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          {/* Column 1: Live Interactive Preview Frame */}
          <div className="lg:col-span-6">
            <OrbitalGlobePreview locale={locale} interactive={false} />
          </div>

          {/* Column 2: Narrative, Proof Metrics, Unboxed Stack, CTAs */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="mb-2 font-mono text-xs text-[#D8BC8E]">
                01 · {flagship.role[locale]}
              </p>

              <h3
                className={`font-display-editorial mb-2 font-bold text-[#F5EFE4] ${
                  isRtl ? 'text-3xl sm:text-4xl' : 'text-4xl sm:text-5xl tracking-wide'
                }`}
              >
                {flagship.title}
              </h3>

              <p className="mb-4 text-sm font-medium text-[#D8BC8E]/90">
                {flagship.subtitle[locale]}
              </p>

              <p className="mb-6 text-sm leading-relaxed text-[#A49B8E] sm:text-[15px]">
                {flagship.summary[locale]}
              </p>

              {/* Proof Metrics Strip (Claim-to-Proof Adjacency) */}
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

              {/* Clean Unboxed Tech Stack Metadata */}
              <p className="mb-7 font-mono text-xs leading-relaxed text-[#A49B8E]">
                {flagship.techStack.join(' · ')}
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3">
              <motion.button
                type="button"
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onOpenCaseStudy(flagship.slug)}
                className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-lg bg-[#D8BC8E] px-5 py-2.5 text-sm font-semibold text-[#09090A] transition-colors hover:bg-[#E8CFA4] cursor-pointer"
              >
                <span>
                  {locale === 'ar' ? 'قراءة دراسة الحالة' : 'Read Case Study'}
                </span>
                <ArrowIcon className="h-4 w-4" aria-hidden="true" />
              </motion.button>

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
    </section>
  );
}
