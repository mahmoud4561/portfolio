import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import type { Locale } from '../../data/profile';
import { experiences } from '../../data/experience';
import { EditorialStar } from '../common/BrandMarks';

interface ExperienceListProps {
  locale: Locale;
  onOpenExperience?: () => void;
}

export function ExperienceList({
  locale,
  onOpenExperience,
}: ExperienceListProps) {
  const isRtl = locale === 'ar';
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  return (
    <section
      id="experience"
      className="mx-auto max-w-6xl scroll-mt-20 px-4 py-16 sm:px-6 md:py-24"
    >
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-[#D8BC8E]/18 pb-5">
        <div>
          <p className="mb-2 text-xs font-medium text-[#D8BC8E]">
            {locale === 'ar' ? '05 · القيادة والتدريب' : '05 · Leadership & Mentorship'}
          </p>
          <h2
            className={`font-display-editorial flex items-center gap-3 font-bold text-[#F5EFE4] ${
              isRtl ? 'text-3xl sm:text-4xl' : 'text-4xl sm:text-5xl tracking-wide'
            }`}
          >
            <span>{locale === 'ar' ? 'الخبرة' : 'EXPERIENCE'}</span>
            <EditorialStar className="h-4 w-4 text-[#D8BC8E]" />
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <p className="text-xs text-[#A49B8E]">
            {locale === 'ar'
              ? 'بناء المجتمعات التقنية ومراجعة الكود'
              : 'Community Building & Technical Mentorship'}
          </p>
          {onOpenExperience && (
            <button
              type="button"
              onClick={onOpenExperience}
              className="inline-flex min-h-[36px] items-center gap-1.5 whitespace-nowrap text-xs font-medium text-[#D8BC8E] transition-colors hover:text-[#E8CFA4] cursor-pointer"
            >
              <span>{locale === 'ar' ? 'تفاصيل الخبرة والإنجازات' : 'Full Timeline'}</span>
              <ArrowIcon className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      <div className="divide-y divide-[#D8BC8E]/18 rounded-2xl border border-[#D8BC8E]/18 bg-[#12110F]">
        {experiences.map((item, idx) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.5,
              delay: idx * 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="grid grid-cols-1 gap-4 p-6 sm:p-8 md:grid-cols-12 md:gap-8"
          >
            <div className="md:col-span-4">
              <p className="font-mono text-xs tabular-nums text-[#D8BC8E]">
                {item.period[locale]}
              </p>
              <h3 className="mt-1.5 text-lg font-semibold text-[#F5EFE4]">
                {item.role[locale]}
              </h3>
              <p className="mt-1 text-sm text-[#A49B8E]">{item.organization}</p>
            </div>

            <div className="md:col-span-8">
              <p className="text-sm leading-relaxed text-[#F5EFE4]/85 sm:text-[15px]">
                {item.summary[locale]}
              </p>
              <p className="mt-3 font-mono text-xs text-[#D8BC8E]/80">
                {item.impact[locale]}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
