import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { Check } from 'lucide-react';
import { profile, type Locale } from './data/profile';
import { projects } from './data/projects';
import {
  parseRouteView,
  routeToPath,
  type PageRoute,
} from './utils/portfolioLogic';
import { CursorSpotlight } from './components/motion/CursorSpotlight';
import { TopBar } from './components/layout/TopBar';
import { HeroSection } from './components/sections/HeroSection';
import { FlagshipProject } from './components/sections/FlagshipProject';
import { ServicesGrid } from './components/sections/ServicesGrid';
import { SkillsSection } from './components/sections/SkillsSection';
import { AboutSection } from './components/sections/AboutSection';
import { ExperienceList } from './components/sections/ExperienceList';
import { CurvedFooter } from './components/layout/CurvedFooter';
import { WorkPage } from './components/pages/WorkPage';
import { CaseStudyPage } from './components/pages/CaseStudyPage';
import { ServicesPage } from './components/pages/ServicesPage';
import { AboutPage } from './components/pages/AboutPage';
import { ExperiencePage } from './components/pages/ExperiencePage';
import { ContactPage } from './components/pages/ContactPage';
import { CommandPalette } from './components/widgets/CommandPalette';

export default function App() {
  const [locale, setLocale] = useState<Locale>(() => {
    try {
      const saved = window.localStorage.getItem('ma-portfolio-locale');
      return saved === 'ar' ? 'ar' : 'en';
    } catch {
      return 'en';
    }
  });

  const [route, setRoute] = useState<PageRoute>(() =>
    parseRouteView(window.location.pathname)
  );
  const [contactServicePreset, setContactServicePreset] = useState<
    string | undefined
  >(undefined);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Sync HTML lang & dir attributes seamlessly for full LTR/RTL mirroring
  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === 'ar' ? 'rtl' : 'ltr';
    try {
      window.localStorage.setItem('ma-portfolio-locale', locale);
    } catch {
      // Ignore storage errors in restricted iframes
    }
  }, [locale]);

  // Listen for browser back/forward history changes
  useEffect(() => {
    const onPopState = () => {
      setRoute(parseRouteView(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Global Cmd+K / Ctrl+K listener
  useEffect(() => {
    const handleShortcut = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleShortcut);
    return () => window.removeEventListener('keydown', handleShortcut);
  }, []);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2500);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(profile.contact.email);
    } catch {
      const temp = document.createElement('textarea');
      temp.value = profile.contact.email;
      temp.style.position = 'fixed';
      temp.style.opacity = '0';
      document.body.appendChild(temp);
      temp.select();
      document.execCommand('copy');
      document.body.removeChild(temp);
    }
    showToast(profile.ui.footer.copiedToast[locale]);
  }, [locale, showToast]);

  const scrollToSection = useCallback((sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleNavigate = useCallback((nextRoute: PageRoute) => {
    const nextPath = routeToPath(nextRoute);
    if (window.location.pathname !== nextPath) {
      window.history.pushState({}, '', nextPath);
    }
    setRoute(nextRoute);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  const handleStartServiceInquiry = useCallback(
    (serviceId: string) => {
      setContactServicePreset(serviceId);
      handleNavigate({ view: 'contact' });
    },
    [handleNavigate]
  );

  const activeProject =
    route.view === 'case-study'
      ? projects.find((p) => p.slug === route.slug) ?? projects[0]
      : null;

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-clip bg-[#09090A] text-[#F5EFE4]">
        <CursorSpotlight />

        <TopBar
          locale={locale}
          onToggleLocale={setLocale}
          onOpenCommandPalette={() => setPaletteOpen(true)}
          onNavigate={handleNavigate}
          activeRoute={route}
        />

        <main>
          {route.view === 'work' && (
            <WorkPage
              locale={locale}
              onNavigate={handleNavigate}
              onCopyEmail={handleCopyEmail}
              onShowToast={showToast}
            />
          )}

          {route.view === 'case-study' && activeProject && (
            <CaseStudyPage
              locale={locale}
              project={activeProject}
              onNavigate={handleNavigate}
              onShowToast={showToast}
            />
          )}

          {route.view === 'services' && (
            <ServicesPage
              locale={locale}
              onNavigate={handleNavigate}
              onStartServiceInquiry={handleStartServiceInquiry}
              onCopyEmail={handleCopyEmail}
            />
          )}

          {route.view === 'about' && (
            <AboutPage
              locale={locale}
              onNavigate={handleNavigate}
              onCopyEmail={handleCopyEmail}
            />
          )}

          {route.view === 'experience' && (
            <ExperiencePage
              locale={locale}
              onNavigate={handleNavigate}
              onCopyEmail={handleCopyEmail}
            />
          )}

          {route.view === 'contact' && (
            <ContactPage
              locale={locale}
              initialServiceId={contactServicePreset}
              onCopyEmail={handleCopyEmail}
              onShowToast={showToast}
            />
          )}

          {route.view === 'home' && (
            <>
              <HeroSection
                locale={locale}
                onScrollToSection={scrollToSection}
                onOpenContact={() => handleNavigate({ view: 'contact' })}
              />
              <FlagshipProject
                locale={locale}
                onOpenCaseStudy={(slug) =>
                  handleNavigate({ view: 'case-study', slug })
                }
                onViewAllWork={() => handleNavigate({ view: 'work' })}
              />
              <ServicesGrid
                locale={locale}
                onOpenServices={() => handleNavigate({ view: 'services' })}
              />
              <SkillsSection locale={locale} />
              <AboutSection
                locale={locale}
                onOpenAbout={() => handleNavigate({ view: 'about' })}
              />
              <ExperienceList
                locale={locale}
                onOpenExperience={() => handleNavigate({ view: 'experience' })}
              />
              <CurvedFooter
                locale={locale}
                onCopyEmail={handleCopyEmail}
                onOpenContact={() => handleNavigate({ view: 'contact' })}
              />
            </>
          )}
        </main>

        <CommandPalette
          open={paletteOpen}
          locale={locale}
          onClose={() => setPaletteOpen(false)}
          onCopyEmail={handleCopyEmail}
          onToggleLocale={() => setLocale((prev) => (prev === 'en' ? 'ar' : 'en'))}
          onNavigate={handleNavigate}
        />

        {/* Toast Feedback */}
        <AnimatePresence>
          {toastMessage && (
            <motion.div
              role="status"
              aria-live="polite"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="fixed bottom-6 start-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-lg border border-[#D8BC8E]/40 bg-[#141310] px-4 py-2.5 text-sm font-medium text-[#F5EFE4] shadow-xl rtl:translate-x-1/2"
            >
              <Check className="h-4 w-4 text-[#D8BC8E]" aria-hidden="true" />
              <span className="whitespace-nowrap">{toastMessage}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
