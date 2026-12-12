import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Briefcase,
  Copy,
  ExternalLink,
  FolderGit2,
  Globe,
  Languages,
  Mail,
  Search,
  Sparkles,
  User,
  X,
} from 'lucide-react';
import { profile, type Locale } from '../../data/profile';
import { projects } from '../../data/projects';
import {
  filterCommands,
  type CommandGroupId,
  type CommandItem,
  type PageRoute,
} from '../../utils/portfolioLogic';

interface CommandPaletteProps {
  open: boolean;
  locale: Locale;
  onClose: () => void;
  onCopyEmail: () => void;
  onToggleLocale: () => void;
  onNavigate: (route: PageRoute) => void;
}

const GROUP_LABELS: Record<CommandGroupId, { en: string; ar: string }> = {
  actions: { en: 'Quick Actions', ar: 'إجراءات سريعة' },
  navigation: { en: 'Navigation', ar: 'التنقل' },
  external: { en: 'External Links', ar: 'روابط خارجية' },
};

export function CommandPalette({
  open,
  locale,
  onClose,
  onCopyEmail,
  onToggleLocale,
  onNavigate,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const flagship = projects[0];

  const allCommands = useMemo<CommandItem[]>(() => {
    const items: CommandItem[] = [
      {
        id: 'copy-email',
        group: 'actions',
        label: { en: 'Copy Email', ar: 'نسخ البريد الإلكتروني' },
        keywords: ['email', 'mail', 'gmail', 'contact', 'نسخ', 'ايميل'],
      },
      {
        id: 'switch-locale',
        group: 'actions',
        label: {
          en: 'Switch to Arabic / English',
          ar: 'تبديل اللغة (EN / عربي)',
        },
        keywords: ['language', 'arabic', 'english', 'rtl', 'ltr', 'لغة', 'عربي'],
      },
      {
        id: 'start-project',
        group: 'actions',
        label: { en: 'Start a Project', ar: 'ابدأ مشروعك' },
        keywords: ['hire', 'freelance', 'contact', 'project', 'مشروع', 'تواصل'],
      },
      {
        id: 'nav-home',
        group: 'navigation',
        label: { en: 'Home', ar: 'الصفحة الرئيسية' },
        keywords: ['home', 'portfolio', 'overview', 'الرئيسية'],
      },
      {
        id: 'nav-work',
        group: 'navigation',
        label: { en: 'Selected Work', ar: 'معرض الأعمال' },
        keywords: ['work', 'projects', 'portfolio', 'أعمال'],
      },
      {
        id: 'nav-terramatch',
        group: 'navigation',
        label: {
          en: 'Featured Work: TerraMatch',
          ar: 'المشروع الرئيسي: TerraMatch',
        },
        keywords: ['terramatch', 'nasa', 'case study', 'globe', 'work', 'مشروع'],
      },
      {
        id: 'nav-services',
        group: 'navigation',
        label: { en: 'Services', ar: 'الخدمات' },
        keywords: ['landing', 'react', 'figma', 'خدمات'],
      },
      {
        id: 'nav-about',
        group: 'navigation',
        label: { en: 'About Me', ar: 'عنّي' },
        keywords: ['bio', 'sohag', 'university', 'عنّي'],
      },
      {
        id: 'nav-experience',
        group: 'navigation',
        label: { en: 'Experience', ar: 'الخبرة' },
        keywords: ['ieee', 'cipher', 'instructor', 'خبرة'],
      },
      {
        id: 'ext-github',
        group: 'external',
        label: { en: 'GitHub Profile', ar: 'حساب GitHub' },
        keywords: ['github', 'code', 'repos', 'mahmoud4561'],
      },
      {
        id: 'ext-linkedin',
        group: 'external',
        label: { en: 'LinkedIn Profile', ar: 'حساب LinkedIn' },
        keywords: ['linkedin', 'network', 'profile'],
      },
    ];

    if (flagship.liveUrl) {
      items.push({
        id: 'ext-terramatch-live',
        group: 'external',
        label: {
          en: 'TerraMatch Live Demo',
          ar: 'معاينة TerraMatch المباشرة',
        },
        keywords: ['demo', 'live', 'terramatch'],
      });
    }

    return items;
  }, [flagship.liveUrl]);

  const filtered = useMemo(
    () => filterCommands(allCommands, query),
    [allCommands, query]
  );

  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIndex(0);
      window.setTimeout(() => inputRef.current?.focus(), 30);
    }
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  const executeCommand = (command: CommandItem) => {
    onClose();
    switch (command.id) {
      case 'copy-email':
        onCopyEmail();
        break;
      case 'switch-locale':
        onToggleLocale();
        break;
      case 'start-project':
        onNavigate({ view: 'contact' });
        break;
      case 'nav-home':
        onNavigate({ view: 'home' });
        break;
      case 'nav-work':
        onNavigate({ view: 'work' });
        break;
      case 'nav-services':
        onNavigate({ view: 'services' });
        break;
      case 'nav-terramatch':
        onNavigate({ view: 'case-study', slug: flagship.slug });
        break;
      case 'nav-about':
        onNavigate({ view: 'about' });
        break;
      case 'nav-experience':
        onNavigate({ view: 'experience' });
        break;
      case 'ext-github':
        window.open(profile.contact.github, '_blank', 'noopener,noreferrer');
        break;
      case 'ext-linkedin':
        window.open(profile.contact.linkedin, '_blank', 'noopener,noreferrer');
        break;
      case 'ext-terramatch-live':
        if (flagship.liveUrl) {
          window.open(flagship.liveUrl, '_blank', 'noopener,noreferrer');
        }
        break;
    }
  };

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key === 'ArrowDown') {
        event.preventDefault();
        setActiveIndex((prev) =>
          filtered.length > 0 ? (prev + 1) % filtered.length : 0
        );
      } else if (event.key === 'ArrowUp') {
        event.preventDefault();
        setActiveIndex((prev) =>
          filtered.length > 0
            ? (prev - 1 + filtered.length) % filtered.length
            : 0
        );
      } else if (event.key === 'Enter' && filtered[activeIndex]) {
        event.preventDefault();
        executeCommand(filtered[activeIndex]);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, filtered, activeIndex]);

  const renderIcon = (id: string) => {
    const cls = 'h-4 w-4 shrink-0 text-[#D8BC8E]';
    switch (id) {
      case 'copy-email':
        return <Copy className={cls} aria-hidden="true" />;
      case 'switch-locale':
        return <Languages className={cls} aria-hidden="true" />;
      case 'start-project':
        return <Mail className={cls} aria-hidden="true" />;
      case 'nav-home':
        return <Sparkles className={cls} aria-hidden="true" />;
      case 'nav-work':
        return <FolderGit2 className={cls} aria-hidden="true" />;
      case 'nav-services':
        return <Sparkles className={cls} aria-hidden="true" />;
      case 'nav-terramatch':
        return <Globe className={cls} aria-hidden="true" />;
      case 'nav-about':
        return <User className={cls} aria-hidden="true" />;
      case 'nav-experience':
        return <Briefcase className={cls} aria-hidden="true" />;
      case 'ext-github':
        return <FolderGit2 className={cls} aria-hidden="true" />;
      default:
        return <ExternalLink className={cls} aria-hidden="true" />;
    }
  };

  const groups: CommandGroupId[] = ['actions', 'navigation', 'external'];

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[12vh] sm:pt-[15vh]"
          role="dialog"
          aria-modal="true"
          aria-label={locale === 'ar' ? 'القائمة السريعة' : 'Command Palette'}
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -6 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-lg overflow-hidden rounded-2xl border border-[#D8BC8E]/30 bg-[#12110F] shadow-2xl"
          >
            {/* Search Bar */}
            <div className="flex items-center gap-3 border-b border-[#D8BC8E]/15 px-4 py-3.5">
              <Search className="h-4 w-4 shrink-0 text-[#D8BC8E]" aria-hidden="true" />
              <label htmlFor="command-palette-search" className="sr-only">
                {locale === 'ar' ? 'ابحث عن أمر أو قسم' : 'Search commands or sections'}
              </label>
              <input
                ref={inputRef}
                id="command-palette-search"
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  locale === 'ar'
                    ? 'اكتب أمراً أو ابحث عن قسم...'
                    : 'Type a command or search...'
                }
                className="w-full bg-transparent text-sm text-[#F5EFE4] placeholder:text-[#A49B8E] focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label={locale === 'ar' ? 'إغلاق القائمة' : 'Close command palette'}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-[#A49B8E] transition-colors hover:bg-[#1B1915] hover:text-[#F5EFE4] cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Filtered Command Groups */}
            <div className="max-h-[58vh] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <p className="py-10 text-center text-sm text-[#A49B8E]">
                  {locale === 'ar'
                    ? 'لا توجد نتائج مطابقة.'
                    : 'No matching commands found.'}
                </p>
              ) : (
                groups.map((groupId) => {
                  const groupItems = filtered.filter((i) => i.group === groupId);
                  if (groupItems.length === 0) return null;

                  return (
                    <div key={groupId} className="mb-2 last:mb-0">
                      <p className="px-3 py-1.5 font-mono text-[11px] text-[#A49B8E]">
                        {GROUP_LABELS[groupId][locale]}
                      </p>
                      <ul role="listbox" className="space-y-0.5">
                        {groupItems.map((item) => {
                          const flatIdx = filtered.findIndex(
                            (entry) => entry.id === item.id
                          );
                          const isSelected = flatIdx === activeIndex;
                          return (
                            <li key={item.id}>
                              <button
                                type="button"
                                role="option"
                                aria-selected={isSelected}
                                onMouseEnter={() => setActiveIndex(flatIdx)}
                                onClick={() => executeCommand(item)}
                                className={`flex min-h-[42px] w-full items-center justify-between gap-3 rounded-lg px-3 py-2 text-start text-sm transition-colors cursor-pointer ${
                                  isSelected
                                    ? 'bg-[#D8BC8E]/15 text-[#F5EFE4]'
                                    : 'text-[#F5EFE4]/80 hover:bg-[#1B1915]'
                                }`}
                              >
                                <span className="flex items-center gap-3">
                                  {renderIcon(item.id)}
                                  <span>{item.label[locale]}</span>
                                </span>
                                {item.group === 'external' && (
                                  <span className="font-mono text-[11px] text-[#A49B8E]">
                                    ↗
                                  </span>
                                )}
                              </button>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  );
                })
              )}
            </div>

            {/* Keyboard Footer Hints */}
            <div className="flex items-center justify-between border-t border-[#D8BC8E]/15 bg-[#0A0A0B] px-4 py-2.5 font-mono text-[11px] text-[#A49B8E]">
              <span>
                {locale === 'ar'
                  ? '↑↓ للتنقل · Enter للتنفيذ'
                  : '↑↓ Navigate · Enter Select'}
              </span>
              <span>ESC</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
