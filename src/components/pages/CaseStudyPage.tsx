import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight, ExternalLink, Github } from 'lucide-react';
import type { Locale } from '../../data/profile';
import { analogSites, type ProjectCaseStudy } from '../../data/projects';
import { EditorialStar } from '../common/BrandMarks';
import {
  IsruSpectralPanel,
  OrbitalGlobePreview,
  TopoThermalViewer,
} from '../terramatch/TerraMatchVisuals';

import type { PageRoute } from '../../utils/portfolioLogic';

interface CaseStudyPageProps {
  locale: Locale;
  project: ProjectCaseStudy;
  onNavigate: (route: PageRoute) => void;
  onShowToast: (message: string) => void;
}

export function CaseStudyPage({
  locale,
  project,
  onNavigate,
  onShowToast,
}: CaseStudyPageProps) {
  const isRtl = locale === 'ar';
  const BackArrow = isRtl ? ArrowRight : ArrowLeft;
  const [selectedSiteId, setSelectedSiteId] = useState<string>(analogSites[0].id);

  const selectedSite =
    analogSites.find((site) => site.id === selectedSiteId) ?? analogSites[0];

  return (
    <article className="mx-auto max-w-5xl px-4 pb-20 pt-8 sm:px-6 md:pb-28 md:pt-12">
      {/* Back / Breadcrumb Navigation */}
      <nav
        aria-label={locale === 'ar' ? 'مسار التنقل' : 'Breadcrumb'}
        className="mb-8 flex flex-wrap items-center gap-3 text-sm"
      >
        <button
          type="button"
          onClick={() => onNavigate({ view: 'work' })}
          className="inline-flex min-h-[40px] items-center gap-2 whitespace-nowrap font-medium text-[#A49B8E] transition-colors hover:text-[#D8BC8E] cursor-pointer"
        >
          <BackArrow className="h-4 w-4" aria-hidden="true" />
          <span>{locale === 'ar' ? 'العودة للأعمال' : 'Back to Work'}</span>
        </button>
        <span aria-hidden="true" className="text-[#D8BC8E]/35">
          /
        </span>
        <span className="font-mono text-xs text-[#D8BC8E]">
          {project.title}
        </span>
      </nav>

      {/* 1. Case Study Hero */}
      <motion.header
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="mb-10"
      >
        <p className="mb-3 font-mono text-xs text-[#D8BC8E]">
          {locale === 'ar' ? 'دراسة حالة · مشروع رئيسي' : 'Case Study · Flagship Project'}
        </p>

        <h1
          className={`font-display-editorial mb-3 font-bold text-[#F5EFE4] [text-wrap:balance] ${
            isRtl ? 'text-4xl sm:text-5xl' : 'text-5xl sm:text-6xl tracking-wide'
          }`}
        >
          {project.title}
        </h1>

        <p className="mb-8 max-w-2xl text-base leading-relaxed text-[#A49B8E] sm:text-lg">
          {project.subtitle[locale]}
        </p>

        {/* 3-Column Metadata Bar */}
        <dl className="grid grid-cols-1 gap-6 border-y border-[#D8BC8E]/18 py-6 sm:grid-cols-3">
          <div>
            <dt className="mb-1 text-xs text-[#A49B8E]">
              {locale === 'ar' ? 'الدور' : 'Role'}
            </dt>
            <dd className="text-sm font-medium text-[#F5EFE4]">
              {project.role[locale]}
            </dd>
          </div>

          <div>
            <dt className="mb-1 text-xs text-[#A49B8E]">
              {locale === 'ar' ? 'المدة والجائزة' : 'Timeline & Award'}
            </dt>
            <dd className="text-sm font-medium text-[#F5EFE4]">
              {project.timeline[locale]} · Galactic Problem Solver
            </dd>
          </div>

          <div>
            <dt className="mb-1 text-xs text-[#A49B8E]">
              {locale === 'ar' ? 'التقنيات المستخدمة' : 'Tech Stack'}
            </dt>
            <dd className="font-mono text-xs leading-relaxed text-[#D8BC8E]">
              {project.techStack.join(' · ')}
            </dd>
          </div>
        </dl>

        {/* External Links */}
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-lg bg-[#D8BC8E] px-5 py-2.5 text-sm font-semibold text-[#09090A] transition-colors hover:bg-[#E8CFA4]"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
            <span>{locale === 'ar' ? 'مستودع GitHub' : 'GitHub Repo'}</span>
          </a>

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-lg border border-[#D8BC8E]/35 px-5 py-2.5 text-sm font-medium text-[#F5EFE4] transition-colors hover:border-[#D8BC8E] hover:text-[#D8BC8E]"
            >
              <span>{locale === 'ar' ? 'المعاينة المباشرة' : 'Live Demo'}</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          )}
        </div>
      </motion.header>

      {/* 2. Interactive Hero Media Frame */}
      <section aria-label="Interactive Globe Preview" className="mb-16">
        <OrbitalGlobePreview
          locale={locale}
          interactive
          selectedSiteId={selectedSiteId}
          onSelectSite={setSelectedSiteId}
          onExportCsv={() =>
            onShowToast(
              locale === 'ar'
                ? 'تم تصدير ملف CSV لبيانات المواقع'
                : 'Telemetry CSV exported'
            )
          }
        />
        <p className="mt-3 font-mono text-xs text-[#A49B8E]">
          {project.caseStudy.mediaCaptions.heroGlobe[locale]}
        </p>
      </section>

      {/* 3. Challenge & Solution */}
      <section className="mb-16 grid grid-cols-1 gap-8 md:grid-cols-2">
        <div className="rounded-2xl border border-[#D8BC8E]/18 bg-[#12110F] p-6 sm:p-8">
          <p className="mb-2 font-mono text-xs text-[#D8BC8E]">
            01 · {locale === 'ar' ? 'التحدي' : 'The Challenge'}
          </p>
          <h2 className="mb-4 text-xl font-semibold text-[#F5EFE4]">
            {locale === 'ar'
              ? 'توحيد بيانات 20 موقعاً و4 وكالات فضاء'
              : 'Unifying Fragmented Planetary Analog Data'}
          </h2>
          <p className="text-sm leading-relaxed text-[#A49B8E] sm:text-[15px]">
            {project.caseStudy.problem[locale]}
          </p>
        </div>

        <div className="rounded-2xl border border-[#D8BC8E]/18 bg-[#12110F] p-6 sm:p-8">
          <p className="mb-2 font-mono text-xs text-[#D8BC8E]">
            02 · {locale === 'ar' ? 'الحل الهندسي' : 'The Solution'}
          </p>
          <h2 className="mb-4 text-xl font-semibold text-[#F5EFE4]">
            {locale === 'ar'
              ? 'منصة خرائط مدارية بسرعة 60 إطاراً في 48 ساعة'
              : 'A 60 FPS Orbital Cartography Platform in 48 Hours'}
          </h2>
          <p className="text-sm leading-relaxed text-[#A49B8E] sm:text-[15px]">
            {project.caseStudy.solution[locale]}
          </p>
        </div>
      </section>

      {/* 4. Engineering Highlights (4 Cards) */}
      <section className="mb-16">
        <div className="mb-8 flex items-center gap-3 border-b border-[#D8BC8E]/18 pb-4">
          <h2
            className={`font-display-editorial font-bold text-[#F5EFE4] ${
              isRtl ? 'text-2xl sm:text-3xl' : 'text-3xl sm:text-4xl tracking-wide'
            }`}
          >
            {locale === 'ar' ? 'أبرز التحديات الهندسية' : 'ENGINEERING HIGHLIGHTS'}
          </h2>
          <EditorialStar className="h-4 w-4 text-[#D8BC8E]" />
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {project.caseStudy.engineeringChallenges.map((item, index) => (
            <div
              key={item.title.en}
              className="rounded-2xl border border-[#D8BC8E]/18 bg-[#12110F] p-6 transition-colors hover:border-[#D8BC8E]/40"
            >
              <span className="font-display-editorial text-3xl font-bold tabular-nums text-[#D8BC8E]">
                0{index + 1}
              </span>
              <h3 className="mt-3 mb-2.5 text-lg font-semibold text-[#F5EFE4]">
                {item.title[locale]}
              </h3>
              <p className="text-sm leading-relaxed text-[#A49B8E]">
                {item.detail[locale]}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Visual Showcase: Alternating Interactive Blocks */}
      <section className="mb-16 space-y-10">
        <div>
          <TopoThermalViewer locale={locale} site={selectedSite} />
          <p className="mt-3 font-mono text-xs text-[#A49B8E]">
            {project.caseStudy.mediaCaptions.topoThermal[locale]}
          </p>
        </div>

        <div>
          <IsruSpectralPanel locale={locale} site={selectedSite} />
          <p className="mt-3 font-mono text-xs text-[#A49B8E]">
            {project.caseStudy.mediaCaptions.isruModal[locale]}
          </p>
        </div>
      </section>

      {/* 6. Case Study Footer CTA */}
      <footer className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#D8BC8E]/22 bg-[#12110F] p-6 sm:p-8">
        <div>
          <p className="font-mono text-xs text-[#D8BC8E]">
            {locale === 'ar' ? 'هل لديك مشروع مشابه؟' : 'Have a complex UI to ship?'}
          </p>
          <p className="mt-1 text-lg font-semibold text-[#F5EFE4]">
            {locale === 'ar'
              ? 'لنبنِ واجهة سريعة ومميزة لمشروعك القادم.'
              : "Let's engineer a fast, distinctive web experience together."}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => onNavigate({ view: 'home' })}
            className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-lg border border-[#D8BC8E]/30 px-5 py-2.5 text-sm font-medium text-[#F5EFE4] transition-colors hover:border-[#D8BC8E] hover:text-[#D8BC8E] cursor-pointer"
          >
            <BackArrow className="h-4 w-4" aria-hidden="true" />
            <span>{locale === 'ar' ? 'الرئيسية' : 'Back to Home'}</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate({ view: 'contact' })}
            className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-lg bg-[#D8BC8E] px-5 py-2.5 text-sm font-semibold text-[#09090A] transition-colors hover:bg-[#E8CFA4] cursor-pointer"
          >
            <span>{locale === 'ar' ? 'ابدأ مشروعك' : 'Start a Project'}</span>
          </button>
        </div>
      </footer>
    </article>
  );
}
