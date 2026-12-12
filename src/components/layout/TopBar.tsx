import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Command, Menu, X } from 'lucide-react';
import { profile, type Locale } from '../../data/profile';
import { formatSohagTime, type PageRoute } from '../../utils/portfolioLogic';
import { MonogramMA } from '../common/BrandMarks';

interface TopBarProps {
  locale: Locale;
  onToggleLocale: (next: Locale) => void;
  onOpenCommandPalette: () => void;
  onNavigate: (route: PageRoute) => void;
  activeRoute: PageRoute;
}

export function TopBar({
  locale,
  onToggleLocale,
  onOpenCommandPalette,
  onNavigate,
  activeRoute,
}: TopBarProps) {
  const [sohagTime, setSohagTime] = useState<string>(() =>
    formatSohagTime(new Date(), locale)
  );
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    setSohagTime(formatSohagTime(new Date(), locale));
    const timer = window.setInterval(() => {
      setSohagTime(formatSohagTime(new Date(), locale));
    }, 30_000);
    return () => window.clearInterval(timer);
  }, [locale]);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [activeRoute]);

  const navItems: Array<{
    id: 'work' | 'services' | 'about' | 'experience' | 'contact';
    href: string;
    label: string;
  }> = [
    { id: 'work', href: '/work', label: profile.ui.nav.work[locale] },
    { id: 'services', href: '/services', label: profile.ui.nav.services[locale] },
    { id: 'about', href: '/about', label: profile.ui.nav.about[locale] },
    { id: 'experience', href: '/experience', label: profile.ui.nav.experience[locale] },
    { id: 'contact', href: '/contact', label: profile.ui.nav.contact[locale] },
  ];

  const isNavItemActive = (id: 'work' | 'services' | 'about' | 'experience' | 'contact') => {
    if (id === 'work') {
      return activeRoute.view === 'work' || activeRoute.view === 'case-study';
    }
    return activeRoute.view === id;
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#D8BC8E]/15 bg-[#09090A]/88 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        {/* Zone 1: Single-element Brand Monogram */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate({ view: 'home' });
          }}
          aria-label={
            locale === 'ar'
              ? 'العودة للرئيسية - محمود عبدالظاهر'
              : 'Mahmoud Abdelzaher Home'
          }
          className="flex shrink-0 items-center whitespace-nowrap rounded-md py-1 focus-visible:outline-none"
        >
          <MonogramMA
            className="h-7 w-auto"
            textClassName="bg-[#3b2f58]"
          />
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label={locale === 'ar' ? 'التنقل الرئيسي' : 'Primary Navigation'}
          className="hidden items-center gap-7 md:flex"
        >
          {navItems.map((item) => {
            const active = isNavItemActive(item.id);
            return (
              <a
                key={item.id}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate({ view: item.id });
                }}
                className={`relative whitespace-nowrap shrink-0 py-1 text-sm transition-colors duration-200 ${
                  active
                    ? 'font-medium text-[#D8BC8E]'
                    : 'text-[#A49B8E] hover:text-[#F5EFE4]'
                }`}
              >
                {item.label}
                {active && (
                  <motion.span
                    layoutId="active-nav-underline"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-[#D8BC8E]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Sohag Clock + Language Switcher + Command Palette Trigger + Mobile Menu */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <span
            className="hidden items-center gap-1.5 font-mono text-xs tabular-nums text-[#A49B8E] lg:inline-flex whitespace-nowrap"
            title={profile.location.city[locale]}
          >
            <span>{locale === 'ar' ? 'سوهاج' : 'Sohag'}</span>
            <span aria-hidden="true" className="text-[#D8BC8E]/50">
              ·
            </span>
            <time className="text-[#F5EFE4]/85">{sohagTime}</time>
          </span>

          {/* Bilingual EN / عربي Segmented Toggle */}
          <div
            role="group"
            aria-label={locale === 'ar' ? 'اختيار اللغة' : 'Language switcher'}
            className="relative flex items-center rounded-lg border border-[#D8BC8E]/20 bg-[#12110F] p-0.5"
          >
            {(['en', 'ar'] as const).map((code) => {
              const isActive = locale === code;
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => onToggleLocale(code)}
                  aria-pressed={isActive}
                  className={`relative z-10 min-h-[32px] whitespace-nowrap rounded-md px-2.5 py-1 text-xs font-medium transition-colors duration-200 cursor-pointer ${
                    isActive
                      ? 'text-[#09090A]'
                      : 'text-[#A49B8E] hover:text-[#F5EFE4]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="active-locale-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 -z-10 rounded-md bg-[#D8BC8E]"
                    />
                  )}
                  {code === 'en' ? 'EN' : 'عربي'}
                </button>
              );
            })}
          </div>

          {/* ⌘K Command Palette Trigger */}
          <button
            type="button"
            onClick={onOpenCommandPalette}
            aria-label={
              locale === 'ar'
                ? 'فتح القائمة السريعة'
                : 'Open command palette'
            }
            className="inline-flex h-9 min-w-[36px] shrink-0 items-center justify-center gap-1.5 rounded-lg border border-[#D8BC8E]/25 bg-[#12110F] px-2.5 text-xs font-medium text-[#D8BC8E] transition-colors duration-200 hover:border-[#D8BC8E]/55 hover:bg-[#191714] cursor-pointer whitespace-nowrap"
          >
            <Command className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden font-mono text-[11px] sm:inline">K</span>
          </button>

          {/* Mobile Navigation Drawer Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-primary-nav"
            aria-label={
              mobileMenuOpen
                ? locale === 'ar'
                  ? 'إغلاق قائمة التنقل'
                  : 'Close navigation menu'
                : locale === 'ar'
                  ? 'فتح قائمة التنقل'
                  : 'Open navigation menu'
            }
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#D8BC8E]/25 bg-[#12110F] text-[#F5EFE4] transition-colors hover:border-[#D8BC8E]/55 hover:text-[#D8BC8E] md:hidden cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Panel */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            id="mobile-primary-nav"
            aria-label={locale === 'ar' ? 'قائمة الموبايل' : 'Mobile Navigation'}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="border-t border-[#D8BC8E]/15 bg-[#0C0B0A] px-4 py-3 md:hidden"
          >
            <ul className="space-y-1">
              <li>
                <a
                  href="/"
                  aria-current={activeRoute.view === 'home' ? 'page' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate({ view: 'home' });
                  }}
                  className={`flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium transition-colors ${
                    activeRoute.view === 'home'
                      ? 'bg-[#D8BC8E]/15 text-[#D8BC8E]'
                      : 'text-[#F5EFE4]/85 hover:bg-[#171512]'
                  }`}
                >
                  {locale === 'ar' ? 'الرئيسية' : 'Home'}
                </a>
              </li>
              {navItems.map((item) => {
                const active = isNavItemActive(item.id);
                return (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      aria-current={active ? 'page' : undefined}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate({ view: item.id });
                      }}
                      className={`flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium transition-colors ${
                        active
                          ? 'bg-[#D8BC8E]/15 text-[#D8BC8E]'
                          : 'text-[#F5EFE4]/85 hover:bg-[#171512]'
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
