import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Check, Copy, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { profile, type Locale } from '../../data/profile';
import { EditorialStar, GoldSilkRibbon } from '../common/BrandMarks';

interface CurvedFooterProps {
  locale: Locale;
  onCopyEmail: () => void;
  onOpenContact?: () => void;
}

export function CurvedFooter({
  locale,
  onCopyEmail,
  onOpenContact,
}: CurvedFooterProps) {
  const isRtl = locale === 'ar';
  const footerRef = useRef<HTMLElement | null>(null);
  const [copiedLocal, setCopiedLocal] = useState(false);

  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ['start end', 'end end'],
  });

  // Gently flattens the curved architectural bridge as the footer scrolls into view
  const curveScaleY = useTransform(scrollYProgress, [0, 1], [1, 0.25]);

  const handleCopy = () => {
    onCopyEmail();
    setCopiedLocal(true);
    window.setTimeout(() => setCopiedLocal(false), 2200);
  };

  return (
    <footer ref={footerRef} id="contact" className="relative mt-8 scroll-mt-16">
      {/* Curved Scroll-Reactive SVG Bridge */}
      <div className="pointer-events-none relative h-14 w-full overflow-hidden sm:h-20">
        <motion.svg
          style={{ scaleY: curveScaleY, transformOrigin: 'bottom center' }}
          viewBox="0 0 1440 100"
          preserveAspectRatio="none"
          className="h-full w-full"
          aria-hidden="true"
        >
          <path
            d="M0,100 Q720,0 1440,100 L1440,100 L0,100 Z"
            fill="#12110F"
          />
          <path
            d="M0,99 Q720,1 1440,99"
            fill="none"
            stroke="#D8BC8E"
            strokeOpacity="0.28"
            strokeWidth="1.5"
          />
        </motion.svg>
      </div>

      {/* Main Obsidian-Gold Footer Stage */}
      <div className="border-t border-[#D8BC8E]/10 bg-[#12110F] pb-12 pt-10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="relative overflow-hidden rounded-2xl border border-[#D8BC8E]/22 bg-[#0A0A0B]">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Leading Display Block with Silk Ribbon */}
              <div className="relative overflow-hidden border-b border-[#D8BC8E]/15 p-7 sm:p-10 lg:col-span-6 lg:border-b-0 lg:border-e">
                <div className="pointer-events-none absolute inset-0 opacity-65">
                  <GoldSilkRibbon className="h-full w-full" />
                </div>

                <div className="relative z-10">
                  <p className="mb-3 font-mono text-xs text-[#D8BC8E]">
                    06 · {profile.ui.nav.contact[locale]}
                  </p>
                  <h2
                    className={`font-display-editorial font-bold leading-[0.98] text-[#D8BC8E] ${
                      isRtl
                        ? 'text-3xl sm:text-5xl'
                        : 'text-4xl sm:text-6xl tracking-wide'
                    }`}
                  >
                    <span className="block">{profile.ui.footer.headlineTop[locale]}</span>
                    <span className="block text-[#F5EFE4]">
                      {profile.ui.footer.headlineBottom[locale]}
                    </span>
                  </h2>
                  <p className="mt-5 max-w-md text-sm leading-relaxed text-[#A49B8E]">
                    {profile.ui.footer.subcopy[locale]}
                  </p>

                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <motion.button
                      type="button"
                      whileHover={{ y: -1 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={handleCopy}
                      className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-lg bg-[#D8BC8E] px-5 py-2.5 text-sm font-semibold text-[#09090A] transition-colors hover:bg-[#E8CFA4] cursor-pointer"
                    >
                      {copiedLocal ? (
                        <Check className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <Copy className="h-4 w-4" aria-hidden="true" />
                      )}
                      <span>
                        {copiedLocal
                          ? locale === 'ar'
                            ? 'تم النسخ'
                            : 'Copied'
                          : profile.ui.footer.copyEmail[locale]}
                      </span>
                    </motion.button>

                    {onOpenContact ? (
                      <button
                        type="button"
                        onClick={onOpenContact}
                        className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-lg border border-[#D8BC8E]/30 px-5 py-2.5 text-sm font-medium text-[#F5EFE4] transition-colors hover:border-[#D8BC8E] hover:text-[#D8BC8E] cursor-pointer"
                      >
                        <Mail className="h-4 w-4" aria-hidden="true" />
                        <span>
                          {locale === 'ar' ? 'ابدأ مشروعك' : 'Start a Project'}
                        </span>
                      </button>
                    ) : (
                      <a
                        href={`mailto:${profile.contact.email}`}
                        className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-lg border border-[#D8BC8E]/30 px-5 py-2.5 text-sm font-medium text-[#F5EFE4] transition-colors hover:border-[#D8BC8E] hover:text-[#D8BC8E]"
                      >
                        <Mail className="h-4 w-4" aria-hidden="true" />
                        <span>{profile.ui.footer.sendEmail[locale]}</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>

              {/* Trailing Direct Channels (Matches Poster Footer Details) */}
              <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-3 text-sm text-[#F5EFE4]">
                    <Mail className="h-4 w-4 shrink-0 text-[#D8BC8E]" aria-hidden="true" />
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="truncate font-mono text-xs sm:text-sm text-[#F5EFE4] hover:text-[#D8BC8E] transition-colors cursor-pointer"
                    >
                      {profile.contact.email}
                    </button>
                  </div>

                  <div className="flex items-center gap-3 text-sm">
                    <Github className="h-4 w-4 shrink-0 text-[#D8BC8E]" aria-hidden="true" />
                    <a
                      href={profile.contact.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="truncate font-mono text-xs sm:text-sm text-[#A49B8E] transition-colors hover:text-[#F5EFE4]"
                    >
                      github.com/mahmoud4561
                    </a>
                  </div>

                  <div className="flex items-center gap-3 text-sm">
                    <Linkedin className="h-4 w-4 shrink-0 text-[#D8BC8E]" aria-hidden="true" />
                    <a
                      href={profile.contact.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="truncate font-mono text-xs sm:text-sm text-[#A49B8E] transition-colors hover:text-[#F5EFE4]"
                    >
                      linkedin.com/in/mahmoud-ahmed-frontend
                    </a>
                  </div>

                  <div className="flex items-center gap-3 text-sm text-[#A49B8E]">
                    <MapPin className="h-4 w-4 shrink-0 text-[#D8BC8E]" aria-hidden="true" />
                    <span>{profile.location.city[locale]}</span>
                  </div>
                </div>

                {/* Connect Icon Strip */}
                <div className="mt-8 flex items-center justify-between border-t border-[#D8BC8E]/15 pt-6">
                  <div>
                    <p className="mb-3 font-mono text-[11px] uppercase tracking-wider text-[#A49B8E]">
                      {profile.ui.footer.connectLabel[locale]}
                    </p>
                    <div className="flex items-center gap-3">
                      <a
                        href={profile.contact.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="GitHub Profile"
                        className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D8BC8E]/35 text-[#D8BC8E] transition-colors hover:border-[#D8BC8E] hover:bg-[#D8BC8E] hover:text-[#09090A]"
                      >
                        <Github className="h-4 w-4" aria-hidden="true" />
                      </a>
                      <a
                        href={profile.contact.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="LinkedIn Profile"
                        className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D8BC8E]/35 text-[#D8BC8E] transition-colors hover:border-[#D8BC8E] hover:bg-[#D8BC8E] hover:text-[#09090A]"
                      >
                        <Linkedin className="h-4 w-4" aria-hidden="true" />
                      </a>
                      <a
                        href={`mailto:${profile.contact.email}`}
                        aria-label="Send Email"
                        className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D8BC8E]/35 text-[#D8BC8E] transition-colors hover:border-[#D8BC8E] hover:bg-[#D8BC8E] hover:text-[#09090A]"
                      >
                        <Mail className="h-4 w-4" aria-hidden="true" />
                      </a>
                    </div>
                  </div>

                  <EditorialStar className="h-6 w-6 text-[#D8BC8E]/60" />
                </div>
              </div>
            </div>
          </div>

          {/* Quiet Copyright Row */}
          <p className="mt-8 text-center font-mono text-xs text-[#A49B8E]/75">
            {profile.ui.footer.copyright[locale]}
          </p>
        </div>
      </div>
    </footer>
  );
}
