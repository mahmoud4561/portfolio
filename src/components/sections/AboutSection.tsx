import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import type { Locale } from '../../data/profile';
import { aboutData } from '../../data/about';
import { EditorialStar, PortraitCrop } from '../common/BrandMarks';

interface AboutSectionProps {
  locale: Locale;
  onOpenAbout?: () => void;
}

export function AboutSection({ locale, onOpenAbout }: AboutSectionProps) {
  const isRtl = locale === 'ar';
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  return (
    <section
      id="about"
      className="mx-auto max-w-6xl scroll-mt-20 px-4 py-16 sm:px-6 md:py-24"
    >
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-[#D8BC8E]/18 pb-5">
        <div>
          <p className="mb-2 text-xs font-medium text-[#D8BC8E]">
            04 · {aboutData.sectionKicker[locale]}
          </p>
          <h2
            className={`font-display-editorial flex items-center gap-3 font-bold text-[#F5EFE4] ${
              isRtl ? 'text-3xl sm:text-4xl' : 'text-4xl sm:text-5xl tracking-wide'
            }`}
          >
            <span>{aboutData.heading[locale]}</span>
            <EditorialStar className="h-4 w-4 text-[#D8BC8E]" />
          </h2>
        </div>

        {onOpenAbout && (
          <button
            type="button"
            onClick={onOpenAbout}
            className="inline-flex min-h-[36px] items-center gap-1.5 whitespace-nowrap text-xs font-medium text-[#D8BC8E] transition-colors hover:text-[#E8CFA4] cursor-pointer"
          >
            <span>{locale === 'ar' ? 'القصة الكاملة والمبادئ' : 'Full Story & Principles'}</span>
            <ArrowIcon className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-10">
        {/* Column 1: Grayscale-to-Color Avatar + Monospace Quick Facts */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-5 md:col-span-5"
        >
          <PortraitCrop
            variant="about"
            grayscaleHover
            alt={
              locale === 'ar'
                ? 'محمود عبدالظاهر - مطور واجهات أمامية'
                : 'Mahmoud Abdelzaher portrait'
            }
            className="group mx-auto aspect-[4/5] w-full max-w-[260px] md:max-w-none"
          />

          <div className="rounded-2xl border border-[#D8BC8E]/18 bg-[#12110F] p-5">
            <p className="mb-4 font-mono text-xs font-medium text-[#D8BC8E]">
              {aboutData.quickFactsTitle[locale]}
            </p>
            <dl className="space-y-3">
              {aboutData.quickFacts.map((fact) => (
                <div
                  key={fact.label.en}
                  className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#D8BC8E]/10 pb-2.5 last:border-b-0 last:pb-0"
                >
                  <dt className="font-mono text-xs text-[#A49B8E]">
                    {fact.label[locale]}
                  </dt>
                  <dd className="text-xs font-medium text-[#F5EFE4] text-end">
                    {fact.value[locale]}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </motion.div>

        {/* Column 2: Personal & Technical Narrative */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col justify-center space-y-6 md:col-span-7"
        >
          {aboutData.paragraphs.map((paragraph, index) => (
            <p
              key={index}
              className="text-base leading-[1.78] text-[#F5EFE4]/88 sm:text-[17px]"
            >
              {paragraph[locale]}
            </p>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
