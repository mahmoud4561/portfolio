import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import type { Locale } from '../../data/profile';
import { freelanceProcess, services, skills } from '../../data/experience';
import type { PageRoute } from '../../utils/portfolioLogic';
import { EditorialStar } from '../common/BrandMarks';
import { CurvedFooter } from '../layout/CurvedFooter';

interface ServicesPageProps {
  locale: Locale;
  onNavigate: (route: PageRoute) => void;
  onStartServiceInquiry: (serviceId: string) => void;
  onCopyEmail: () => void;
}

export function ServicesPage({
  locale,
  onNavigate,
  onStartServiceInquiry,
  onCopyEmail,
}: ServicesPageProps) {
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
              ? '02 · خدمات تطوير الواجهات الأمامية'
              : '02 · Front-End Freelance Services'}
          </p>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h1
              className={`font-display-editorial font-bold text-[#F5EFE4] [text-wrap:balance] ${
                isRtl ? 'text-4xl sm:text-5xl' : 'text-5xl sm:text-6xl tracking-wide'
              }`}
            >
              <span>
                {locale === 'ar' ? 'الخدمات ومنهجية العمل' : 'SERVICES & PROCESS'}
              </span>
              <EditorialStar className="ms-3 inline-block h-5 w-5 align-middle text-[#D8BC8E]" />
            </h1>
            <p className="max-w-md text-sm leading-relaxed text-[#A49B8E]">
              {locale === 'ar'
                ? 'تصميم وتنفيذ واجهات سريعة ومتجاوبة بـ React وNext.js وTailwind CSS مع دعم كامل للعربية والإنجليزية.'
                : 'Focused front-end engineering for founders, studios, and product teams—built with React, Next.js, TypeScript, and smooth motion design.'}
            </p>
          </div>
        </motion.header>

        {/* Detailed Service Offering Cards */}
        <div className="mb-16 space-y-6">
          {services.map((service, idx) => (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: idx * 0.07,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="rounded-2xl border border-[#D8BC8E]/20 bg-[#12110F] p-6 transition-colors hover:border-[#D8BC8E]/40 sm:p-8"
            >
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                {/* Leading Service Overview */}
                <div className="flex flex-col justify-between lg:col-span-5">
                  <div>
                    <span className="font-display-editorial block text-4xl font-bold tabular-nums text-[#D8BC8E]">
                      {service.number}
                    </span>

                    <h2 className="mt-3 mb-3 text-2xl font-semibold text-[#F5EFE4]">
                      {service.title[locale]}
                    </h2>

                    <p className="mb-4 text-sm leading-relaxed text-[#A49B8E] sm:text-[15px]">
                      {service.description[locale]}
                    </p>

                    <p className="mb-4 text-xs leading-relaxed text-[#D8BC8E]/85">
                      <span className="font-mono text-[#A49B8E]">
                        {locale === 'ar' ? 'مثالي لـ: ' : 'Best fit: '}
                      </span>
                      {service.idealFor[locale]}
                    </p>

                    <p className="border-t border-[#D8BC8E]/12 pt-3 font-mono text-[11px] leading-relaxed text-[#A49B8E]">
                      {service.deliverables[locale]}
                    </p>
                  </div>

                  <div className="mt-6">
                    <button
                      type="button"
                      onClick={() => onStartServiceInquiry(service.id)}
                      className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-lg bg-[#D8BC8E] px-5 py-2.5 text-sm font-semibold text-[#09090A] transition-colors hover:bg-[#E8CFA4] cursor-pointer"
                    >
                      <span>
                        {locale === 'ar'
                          ? 'اطلب هذه الخدمة'
                          : 'Discuss This Service'}
                      </span>
                      <ArrowIcon className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                {/* Trailing Included Engineering Craft */}
                <div className="border-t border-[#D8BC8E]/15 pt-6 lg:col-span-7 lg:border-s lg:border-t-0 lg:ps-8 lg:pt-0">
                  <p className="mb-4 font-mono text-xs text-[#D8BC8E]">
                    {locale === 'ar' ? 'ما ستحصل عليه' : 'Included Engineering Craft'}
                  </p>
                  <ul className="space-y-4">
                    {service.highlights.map((point, pointIdx) => (
                      <li
                        key={pointIdx}
                        className="flex items-start gap-3 text-sm leading-relaxed text-[#F5EFE4]/88"
                      >
                        <Check
                          className="mt-1 h-4 w-4 shrink-0 text-[#D8BC8E]"
                          aria-hidden="true"
                        />
                        <span>{point[locale]}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* 4-Stage Freelance Workflow */}
        <section aria-labelledby="workflow-heading" className="mb-16">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-[#D8BC8E]/18 pb-4">
            <div>
              <p className="mb-1.5 font-mono text-xs text-[#D8BC8E]">
                {locale === 'ar' ? 'منهجية التنفيذ' : 'Workflow'}
              </p>
              <h2
                id="workflow-heading"
                className={`font-display-editorial font-bold text-[#F5EFE4] ${
                  isRtl ? 'text-2xl sm:text-3xl' : 'text-3xl sm:text-4xl tracking-wide'
                }`}
              >
                {locale === 'ar' ? 'من الفكرة إلى الإطلاق' : 'FROM BRIEF TO LAUNCH'}
              </h2>
            </div>
            <p className="text-xs text-[#A49B8E]">
              {locale === 'ar'
                ? 'تواصل شفاف · تسليم منظم · كود جاهز للتوسع'
                : 'Transparent Communication · Clean Milestones'}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
            {freelanceProcess.map((step) => (
              <div
                key={step.number}
                className="flex flex-col justify-between rounded-2xl border border-[#D8BC8E]/18 bg-[#12110F] p-6"
              >
                <div>
                  <span className="font-display-editorial text-3xl font-bold tabular-nums text-[#D8BC8E]">
                    {step.number}
                  </span>
                  <h3 className="mt-3 mb-2 text-base font-semibold text-[#F5EFE4]">
                    {step.title[locale]}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#A49B8E]">
                    {step.description[locale]}
                  </p>
                </div>
                <p className="mt-5 border-t border-[#D8BC8E]/12 pt-3 font-mono text-[11px] text-[#D8BC8E]/80">
                  {step.output[locale]}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Core Technical Stack Matrix */}
        <section
          aria-labelledby="stack-matrix-heading"
          className="rounded-2xl border border-[#D8BC8E]/18 bg-[#12110F] p-6 sm:p-8"
        >
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-[#D8BC8E]/15 pb-5">
            <div>
              <p className="mb-1.5 font-mono text-xs text-[#D8BC8E]">
                {locale === 'ar' ? 'التقنيات الأساسية' : 'Core Stack'}
              </p>
              <h2
                id="stack-matrix-heading"
                className={`font-display-editorial font-bold text-[#F5EFE4] ${
                  isRtl ? 'text-2xl sm:text-3xl' : 'text-3xl sm:text-4xl tracking-wide'
                }`}
              >
                {locale === 'ar' ? 'الأدوات والتقنيات' : 'TECHNICAL TOOLKIT'}
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onNavigate({ view: 'work' })}
              className="inline-flex min-h-[40px] items-center gap-2 whitespace-nowrap text-sm font-medium text-[#D8BC8E] transition-colors hover:text-[#E8CFA4] cursor-pointer"
            >
              <span>{locale === 'ar' ? 'شاهدها في TerraMatch' : 'See It in TerraMatch'}</span>
              <ArrowIcon className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {skills.map((skill) => (
              <div
                key={skill.id}
                className="flex items-start gap-4 rounded-xl border border-[#D8BC8E]/14 bg-[#0A0A0B] p-4"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#D8BC8E]/40 bg-[#12110F]">
                  <span className="font-mono text-xs font-semibold text-[#D8BC8E]">
                    {skill.code}
                  </span>
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#F5EFE4]">
                    {skill.name}
                  </p>
                  <p className="font-mono text-[11px] text-[#D8BC8E]/80">
                    {skill.category[locale]}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#A49B8E]">
                    {skill.focus[locale]}
                  </p>
                </div>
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
