import { motion } from 'motion/react';
import { ArrowDownRight, ArrowUpRight, MapPin } from 'lucide-react';
import { profile, type Locale } from '../../data/profile';
import {
  EditorialStar,
  GoldSilkRibbon,
  PortraitCrop,
  SignatureSVG,
} from '../common/BrandMarks';

interface HeroSectionProps {
  locale: Locale;
  onScrollToSection: (sectionId: string) => void;
  onOpenContact?: () => void;
}

export function HeroSection({
  locale,
  onScrollToSection,
  onOpenContact,
}: HeroSectionProps) {
  const isRtl = locale === 'ar';
  const tocItems = profile.ui.toc.items;
  const firstHalf = tocItems.slice(0, 3);
  const secondHalf = tocItems.slice(3, 6);

  return (
    <section
      id="top"
      className="relative mx-auto max-w-6xl px-4 pb-16 pt-8 sm:px-6 sm:pt-12 md:pb-24"
    >
      {/* Editorial Top Meta Strip (Matches Poster Masthead Rhythm) */}
      <div className="mb-4 flex items-center justify-between border-b border-[#D8BC8E]/15 pb-3 text-xs text-[#A49B8E]">
        <span className="font-medium tracking-wide text-[#F5EFE4]/85">
          {profile.role[locale]}
        </span>
        <span className="font-mono tabular-nums text-[#D8BC8E]">
          {profile.year}
        </span>
      </div>

      {/* Sculptural Display Masthead */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="mb-8 sm:mb-10"
      >
        <p
          aria-hidden="true"
          className={`font-display-editorial select-none text-center font-bold leading-[0.88] text-[#D8BC8E] ${
            isRtl
              ? 'text-5xl sm:text-7xl md:text-8xl tracking-normal'
              : 'text-[clamp(4.2rem,14.5vw,10.5rem)] tracking-[0.02em]'
          }`}
        >
          {profile.heroMasthead[locale]}
        </p>
      </motion.div>

      {/* Main Hero Split: Editorial Copy + Framed Portrait */}
      <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Start Column: Value Proposition, Signature, Primary CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col justify-between rounded-2xl border border-[#D8BC8E]/18 bg-[#12110F] p-6 sm:p-8 lg:col-span-7"
        >
          <div>
            {/* Clean Unboxed Metadata Line (Zero Pills, Zero Pulsing Dots) */}
            <div className="mb-5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#A49B8E]">
              <span className="font-medium text-[#D8BC8E]">
                {profile.availability.label[locale]}
              </span>
              <span aria-hidden="true" className="text-[#D8BC8E]/40">
                ·
              </span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5 text-[#D8BC8E]/80" aria-hidden="true" />
                {profile.location.city[locale]}
              </span>
            </div>

            <h1
              className={`font-display-editorial mb-5 font-bold leading-[1.06] text-[#F5EFE4] [text-wrap:balance] ${
                isRtl
                  ? 'text-3xl sm:text-5xl'
                  : 'text-4xl sm:text-5xl lg:text-[3.5rem] tracking-tight'
              }`}
            >
              {profile.heroHeadline[locale]}
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-[#A49B8E] sm:text-[17px]">
              {profile.tagline[locale]}
            </p>

            {/* Editorial Proof Highlights (Zero Pills, Clean Unboxed Hierarchy) */}
            <dl className="mt-7 grid grid-cols-1 gap-4 border-t border-[#D8BC8E]/12 pt-5 sm:grid-cols-3">
              <div>
                <dt className="font-mono text-[11px] text-[#A49B8E]">
                  {locale === 'ar' ? 'هاكاثون NASA' : 'NASA Space Apps'}
                </dt>
                <dd className="mt-1 text-xs font-semibold text-[#F5EFE4]">
                  Galactic Problem Solver
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] text-[#A49B8E]">
                  IEEE Sohag SB
                </dt>
                <dd className="mt-1 text-xs font-semibold text-[#F5EFE4]">
                  {locale === 'ar' ? 'رئيس مسار Front-End (~40)' : 'Head of Front-End (~40)'}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] text-[#A49B8E]">
                  {locale === 'ar' ? 'الأداء والتجربة' : 'Engineering Focus'}
                </dt>
                <dd className="mt-1 text-xs font-semibold text-[#F5EFE4]">
                  {locale === 'ar' ? 'React · Next.js · RTL' : 'React · Next.js · Motion'}
                </dd>
              </div>
            </dl>
          </div>

          {/* Signature + Action Row */}
          <div className="mt-7 border-t border-[#D8BC8E]/15 pt-6">
            <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
              <div>
                <SignatureSVG className="mb-0.5 h-9 w-auto" />
                <p className="font-mono text-[11px] tracking-[0.12em] text-[#A49B8E]">
                  {profile.location.availabilityNote[locale]}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <motion.button
                type="button"
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.98 }}
                onClick={() =>
                  onOpenContact ? onOpenContact() : onScrollToSection('contact')
                }
                className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-lg bg-[#D8BC8E] px-6 py-2.5 text-sm font-semibold text-[#09090A] transition-colors duration-200 hover:bg-[#E8CFA4] cursor-pointer"
              >
                <span>{profile.ui.hero.startProject[locale]}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </motion.button>

              <motion.button
                type="button"
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onScrollToSection('work')}
                className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-lg border border-[#D8BC8E]/35 bg-transparent px-6 py-2.5 text-sm font-medium text-[#F5EFE4] transition-colors duration-200 hover:border-[#D8BC8E] hover:text-[#D8BC8E] cursor-pointer"
              >
                <span>{profile.ui.hero.viewWork[locale]}</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* End Column: Studio Editorial Portrait */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
        >
          <PortraitCrop
            variant="hero"
            alt={
              locale === 'ar'
                ? 'صورة محمود عبدالظاهر - مطور واجهات أمامية'
                : 'Portrait of Mahmoud Abdelzaher, Front-End Developer'
            }
            className="mx-auto aspect-[4/4.6] w-full max-w-[360px] lg:h-full lg:max-w-none"
          />
        </motion.div>
      </div>

      {/* Poster-Inspired Editorial Table of Contents Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
        className="mt-8 overflow-hidden rounded-2xl border border-[#D8BC8E]/22 bg-[#12110F]"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* TOC Intro */}
          <div className="flex flex-col justify-between border-b border-[#D8BC8E]/15 p-6 sm:p-7 lg:col-span-4 lg:border-b-0 lg:border-e">
            <h2
              className={`font-display-editorial font-bold leading-tight text-[#D8BC8E] ${
                isRtl ? 'text-2xl sm:text-3xl' : 'text-3xl sm:text-4xl tracking-wide'
              }`}
            >
              {profile.ui.toc.title[locale]}
            </h2>
            <p className="mt-4 flex items-start gap-2.5 text-sm leading-relaxed text-[#A49B8E]">
              <EditorialStar className="mt-1 h-3.5 w-3.5 shrink-0 text-[#D8BC8E]" />
              <span>{profile.ui.toc.subtitle[locale]}</span>
            </p>
          </div>

          {/* 01 - 06 Interactive Directory */}
          <div className="grid grid-cols-1 gap-x-6 p-6 sm:grid-cols-2 sm:p-7 lg:col-span-5">
            <ul className="space-y-2.5">
              {firstHalf.map((item) => (
                <li key={item.num}>
                  <button
                    type="button"
                    onClick={() => onScrollToSection(item.href.replace('#', ''))}
                    className="group flex min-h-[40px] w-full items-center gap-4 border-b border-[#D8BC8E]/12 pb-2 text-start transition-colors hover:border-[#D8BC8E]/45 cursor-pointer"
                  >
                    <span className="font-display-editorial text-2xl font-semibold tabular-nums text-[#D8BC8E]">
                      {item.num}
                    </span>
                    <span className="text-sm font-medium text-[#F5EFE4]/85 transition-colors group-hover:text-[#D8BC8E]">
                      {item.label[locale]}
                    </span>
                  </button>
                </li>
              ))}
            </ul>

            <ul className="mt-2.5 space-y-2.5 sm:mt-0">
              {secondHalf.map((item) => (
                <li key={item.num}>
                  <button
                    type="button"
                    onClick={() => onScrollToSection(item.href.replace('#', ''))}
                    className="group flex min-h-[40px] w-full items-center gap-4 border-b border-[#D8BC8E]/12 pb-2 text-start transition-colors hover:border-[#D8BC8E]/45 cursor-pointer"
                  >
                    <span className="font-display-editorial text-2xl font-semibold tabular-nums text-[#D8BC8E]">
                      {item.num}
                    </span>
                    <span className="text-sm font-medium text-[#F5EFE4]/85 transition-colors group-hover:text-[#D8BC8E]">
                      {item.label[locale]}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Sculptural Gold Silk Visual Accent */}
          <div className="relative hidden overflow-hidden border-s border-[#D8BC8E]/15 lg:col-span-3 lg:block">
            <GoldSilkRibbon className="h-full w-full" />
          </div>
        </div>
      </motion.div>
    </section>
  );
}
