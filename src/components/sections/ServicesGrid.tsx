import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import type { Locale } from '../../data/profile';
import { services } from '../../data/experience';
import { EditorialStar } from '../common/BrandMarks';

interface ServicesGridProps {
  locale: Locale;
  onOpenServices?: () => void;
}

export function ServicesGrid({ locale, onOpenServices }: ServicesGridProps) {
  const isRtl = locale === 'ar';
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  return (
    <section
      id="services"
      className="mx-auto max-w-6xl scroll-mt-20 px-4 py-16 sm:px-6 md:py-24"
    >
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-[#D8BC8E]/18 pb-5">
        <div>
          <p className="mb-2 text-xs font-medium text-[#D8BC8E]">
            {locale === 'ar' ? '02 · ماذا أقدم' : '02 · What I Build'}
          </p>
          <h2
            className={`font-display-editorial flex items-center gap-3 font-bold text-[#F5EFE4] ${
              isRtl ? 'text-3xl sm:text-4xl' : 'text-4xl sm:text-5xl tracking-wide'
            }`}
          >
            <span>{locale === 'ar' ? 'خدمات الفريلانس' : 'FREELANCE SERVICES'}</span>
            <EditorialStar className="h-4 w-4 text-[#D8BC8E]" />
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <p className="text-xs text-[#A49B8E]">
            {locale === 'ar'
              ? 'تسليم سريع · كود نظيف · دعم كامل للعربية والإنجليزية'
              : 'Fast Delivery · Clean TypeScript · Full LTR & RTL'}
          </p>
          {onOpenServices && (
            <button
              type="button"
              onClick={onOpenServices}
              className="inline-flex min-h-[36px] items-center gap-1.5 whitespace-nowrap text-xs font-medium text-[#D8BC8E] transition-colors hover:text-[#E8CFA4] cursor-pointer"
            >
              <span>{locale === 'ar' ? 'تفاصيل الخدمات والمنهجية' : 'Process & Details'}</span>
              <ArrowIcon className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-3">
        {services.map((service, index) => (
          <motion.div
            key={service.id}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.55,
              delay: index * 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="flex flex-col justify-between rounded-2xl border border-[#D8BC8E]/18 bg-[#12110F] p-6 transition-colors duration-200 hover:border-[#D8BC8E]/45"
          >
            <div>
              <span className="font-display-editorial text-4xl font-bold tabular-nums text-[#D8BC8E]">
                {service.number}
              </span>
              <h3 className="mt-4 mb-3 text-lg font-semibold text-[#F5EFE4]">
                {service.title[locale]}
              </h3>
              <p className="text-sm leading-relaxed text-[#A49B8E]">
                {service.description[locale]}
              </p>
            </div>

            <p className="mt-6 border-t border-[#D8BC8E]/12 pt-4 font-mono text-[11px] leading-relaxed text-[#D8BC8E]/80">
              {service.deliverables[locale]}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
