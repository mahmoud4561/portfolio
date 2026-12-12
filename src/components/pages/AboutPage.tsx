import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { profile, type Locale } from '../../data/profile';
import { aboutData } from '../../data/about';
import type { PageRoute } from '../../utils/portfolioLogic';
import {
  EditorialStar,
  GoldSilkRibbon,
  PortraitCrop,
  SignatureSVG,
} from '../common/BrandMarks';
import { CurvedFooter } from '../layout/CurvedFooter';

interface AboutPageProps {
  locale: Locale;
  onNavigate: (route: PageRoute) => void;
  onCopyEmail: () => void;
}

export function AboutPage({
  locale,
  onNavigate,
  onCopyEmail,
}: AboutPageProps) {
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
            03 · {aboutData.sectionKicker[locale]}
          </p>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h1
              className={`font-display-editorial font-bold text-[#F5EFE4] [text-wrap:balance] ${
                isRtl ? 'text-4xl sm:text-5xl' : 'text-5xl sm:text-6xl tracking-wide'
              }`}
            >
              <span>{aboutData.heading[locale]}</span>
              <EditorialStar className="ms-3 inline-block h-5 w-5 align-middle text-[#D8BC8E]" />
            </h1>
            <p className="font-mono text-xs text-[#A49B8E]">
              {profile.fullName[locale]} · {profile.location.city[locale]}
            </p>
          </div>
        </motion.header>

        {/* Primary Portrait + Quick Facts + Narrative Split */}
        <div className="mb-16 grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-10">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-5 md:col-span-5"
          >
            <PortraitCrop
              variant="about"
              grayscaleHover
              alt={
                locale === 'ar'
                  ? 'صورة محمود عبدالظاهر - مطور واجهات أمامية'
                  : 'Portrait of Mahmoud Abdelzaher, Front-End Developer'
              }
              className="group mx-auto aspect-[4/5] w-full max-w-[280px] md:max-w-none"
            />

            <div className="rounded-2xl border border-[#D8BC8E]/18 bg-[#12110F] p-5 sm:p-6">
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

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col justify-between rounded-2xl border border-[#D8BC8E]/18 bg-[#12110F] p-6 sm:p-8 md:col-span-7"
          >
            <div className="space-y-6">
              <p className="font-mono text-xs text-[#D8BC8E]">
                {locale === 'ar'
                  ? 'السيرة والنهج الهندسي'
                  : 'Background & Craft Philosophy'}
              </p>

              {aboutData.paragraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-base leading-[1.82] text-[#F5EFE4]/88 sm:text-[17px]"
                >
                  {paragraph[locale]}
                </p>
              ))}
            </div>

            <div className="mt-8 space-y-6 border-t border-[#D8BC8E]/15 pt-6">
              <dl className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <dt className="font-mono text-[11px] text-[#A49B8E]">
                    {locale === 'ar' ? 'الجامعة' : 'University'}
                  </dt>
                  <dd className="mt-1 text-xs font-semibold text-[#F5EFE4]">
                    {locale === 'ar' ? 'جامعة سوهاج · علوم' : 'Sohag University'}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[11px] text-[#A49B8E]">
                    IEEE Sohag SB
                  </dt>
                  <dd className="mt-1 text-xs font-semibold text-[#F5EFE4]">
                    {locale === 'ar' ? 'رئيس مسار Front-End' : 'Head of Front-End'}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[11px] text-[#A49B8E]">
                    NASA Space Apps
                  </dt>
                  <dd className="mt-1 text-xs font-semibold text-[#F5EFE4]">
                    Galactic Problem Solver
                  </dd>
                </div>
              </dl>

              <div className="border-t border-[#D8BC8E]/12 pt-5">
                <SignatureSVG className="mb-1 h-9 w-auto" />
                <p className="font-mono text-[11px] text-[#A49B8E]">
                  {profile.location.availabilityNote[locale]}
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* 3 Engineering & Design Principles */}
        <section aria-labelledby="principles-heading" className="mb-16">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-[#D8BC8E]/18 pb-4">
            <div>
              <p className="mb-1.5 font-mono text-xs text-[#D8BC8E]">
                {locale === 'ar' ? 'المبادئ الأساسية' : 'Guiding Principles'}
              </p>
              <h2
                id="principles-heading"
                className={`font-display-editorial font-bold text-[#F5EFE4] ${
                  isRtl ? 'text-2xl sm:text-3xl' : 'text-3xl sm:text-4xl tracking-wide'
                }`}
              >
                {locale === 'ar' ? 'كيف أفكر في الواجهات' : 'HOW I APPROACH INTERFACES'}
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onNavigate({ view: 'experience' })}
              className="inline-flex min-h-[40px] items-center gap-2 whitespace-nowrap text-sm font-medium text-[#D8BC8E] transition-colors hover:text-[#E8CFA4] cursor-pointer"
            >
              <span>
                {locale === 'ar'
                  ? 'استكشف الخبرة القيادية'
                  : 'View Leadership & Teaching'}
              </span>
              <ArrowIcon className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {aboutData.principles.map((principle) => (
              <div
                key={principle.number}
                className="rounded-2xl border border-[#D8BC8E]/18 bg-[#12110F] p-6"
              >
                <span className="font-display-editorial text-3xl font-bold tabular-nums text-[#D8BC8E]">
                  {principle.number}
                </span>
                <h3 className="mt-3 mb-2 text-lg font-semibold text-[#F5EFE4]">
                  {principle.title[locale]}
                </h3>
                <p className="text-sm leading-relaxed text-[#A49B8E]">
                  {principle.detail[locale]}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Off-Screen Craft & Influences */}
        <section
          aria-labelledby="offscreen-heading"
          className="relative overflow-hidden rounded-2xl border border-[#D8BC8E]/20 bg-[#12110F]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="relative overflow-hidden border-b border-[#D8BC8E]/15 p-6 sm:p-8 lg:col-span-4 lg:border-b-0 lg:border-e">
              <div className="pointer-events-none absolute inset-0 opacity-45">
                <GoldSilkRibbon className="h-full w-full" />
              </div>
              <div className="relative z-10">
                <p className="mb-2 font-mono text-xs text-[#D8BC8E]">
                  {locale === 'ar' ? 'خارج شاشة الكود' : 'Off-Screen'}
                </p>
                <h2
                  id="offscreen-heading"
                  className={`font-display-editorial font-bold text-[#F5EFE4] ${
                    isRtl ? 'text-2xl sm:text-3xl' : 'text-3xl sm:text-4xl tracking-wide'
                  }`}
                >
                  {locale === 'ar'
                    ? 'العادات التي تُشكّل ذوقي'
                    : 'WHAT SHAPES MY EYE'}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#A49B8E]">
                  {locale === 'ar'
                    ? 'الأشياء التي أمارسها بعيداً عن VS Code وتنعكس مباشرة على طريقتي في التصميم.'
                    : 'Habits outside VS Code that continually sharpen composition, pacing, and problem solving.'}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 divide-y divide-[#D8BC8E]/15 sm:grid-cols-3 sm:divide-x sm:divide-y-0 lg:col-span-8 rtl:sm:divide-x-reverse">
              {aboutData.offScreen.map((item) => (
                <div key={item.id} className="p-6 sm:p-7">
                  <h3 className="mb-2 text-base font-semibold text-[#F5EFE4]">
                    {item.title[locale]}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#A49B8E]">
                    {item.note[locale]}
                  </p>
                </div>
              ))}
            </div>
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
