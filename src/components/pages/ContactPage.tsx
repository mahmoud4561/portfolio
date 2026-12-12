import { useEffect, useState, type FormEvent } from 'react';
import { motion } from 'motion/react';
import {
  Check,
  Clock,
  Copy,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  MapPin,
  RotateCcw,
} from 'lucide-react';
import { profile, type Locale } from '../../data/profile';
import { services } from '../../data/experience';
import {
  buildInquiryBriefText,
  buildInquiryMailtoUrl,
  formatSohagTime,
  validateProjectInquiry,
  type ProjectInquiryDraft,
  type ProjectInquiryValidation,
} from '../../utils/portfolioLogic';
import { EditorialStar, GoldSilkRibbon } from '../common/BrandMarks';

interface ContactPageProps {
  locale: Locale;
  initialServiceId?: string;
  onCopyEmail: () => void;
  onShowToast: (message: string) => void;
}

export function ContactPage({
  locale,
  initialServiceId,
  onCopyEmail,
  onShowToast,
}: ContactPageProps) {
  const isRtl = locale === 'ar';
  const [sohagTime, setSohagTime] = useState<string>(() =>
    formatSohagTime(new Date(), locale)
  );
  const [copiedEmailLocal, setCopiedEmailLocal] = useState(false);

  const [draft, setDraft] = useState<ProjectInquiryDraft>({
    name: '',
    email: '',
    serviceId: initialServiceId || services[0].id,
    languageScope: 'bilingual',
    timeline: 'standard',
    details: '',
  });

  const [errors, setErrors] = useState<ProjectInquiryValidation['errors']>({});
  const [submittedBrief, setSubmittedBrief] = useState<{
    text: string;
    mailto: string;
  } | null>(null);

  useEffect(() => {
    if (initialServiceId) {
      setDraft((prev) => ({ ...prev, serviceId: initialServiceId }));
      setSubmittedBrief(null);
    }
  }, [initialServiceId]);

  useEffect(() => {
    setSohagTime(formatSohagTime(new Date(), locale));
    const timer = window.setInterval(() => {
      setSohagTime(formatSohagTime(new Date(), locale));
    }, 30_000);
    return () => window.clearInterval(timer);
  }, [locale]);

  const serviceOptions = [
    ...services.map((s) => ({ id: s.id, label: s.title })),
    {
      id: 'custom-ui',
      label: { en: 'Custom Web Interface', ar: 'واجهة ويب مخصصة' },
    },
  ];

  const activeServiceLabel =
    serviceOptions.find((opt) => opt.id === draft.serviceId)?.label[locale] ??
    services[0].title[locale];

  const handleCopyEmailClick = () => {
    onCopyEmail();
    setCopiedEmailLocal(true);
    window.setTimeout(() => setCopiedEmailLocal(false), 2200);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validateProjectInquiry(draft);
    if (!validation.valid) {
      setErrors(validation.errors);
      setSubmittedBrief(null);
      return;
    }

    setErrors({});
    const briefText = buildInquiryBriefText(draft, activeServiceLabel, locale);
    const mailtoUrl = buildInquiryMailtoUrl(
      draft,
      profile.contact.email,
      activeServiceLabel,
      locale
    );
    setSubmittedBrief({ text: briefText, mailto: mailtoUrl });
    onShowToast(
      locale === 'ar'
        ? 'تم تجهيز ملخص المشروع بنجاح'
        : 'Project brief prepared'
    );
  };

  const handleCopyBrief = async () => {
    if (!submittedBrief) return;
    try {
      await navigator.clipboard.writeText(submittedBrief.text);
    } catch {
      const temp = document.createElement('textarea');
      temp.value = submittedBrief.text;
      temp.style.position = 'fixed';
      temp.style.opacity = '0';
      document.body.appendChild(temp);
      temp.select();
      document.execCommand('copy');
      document.body.removeChild(temp);
    }
    onShowToast(
      locale === 'ar'
        ? 'تم نسخ ملخص المشروع إلى الحافظة'
        : 'Project brief copied to clipboard'
    );
  };

  const handleReset = () => {
    setDraft({
      name: '',
      email: '',
      serviceId: services[0].id,
      languageScope: 'bilingual',
      timeline: 'standard',
      details: '',
    });
    setErrors({});
    setSubmittedBrief(null);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 pb-20 pt-10 sm:px-6 md:pb-24 md:pt-14">
      {/* Editorial Page Header */}
      <motion.header
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="mb-12 border-b border-[#D8BC8E]/18 pb-7"
      >
        <p className="mb-2.5 font-mono text-xs text-[#D8BC8E]">
          {locale === 'ar' ? '05 · ابدأ مشروعك' : '05 · Start a Project'}
        </p>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h1
            className={`font-display-editorial font-bold text-[#F5EFE4] [text-wrap:balance] ${
              isRtl ? 'text-4xl sm:text-5xl' : 'text-5xl sm:text-6xl tracking-wide'
            }`}
          >
            <span>{locale === 'ar' ? 'لنتواصل ونبدأ البناء' : 'GET IN TOUCH'}</span>
            <EditorialStar className="ms-3 inline-block h-5 w-5 align-middle text-[#D8BC8E]" />
          </h1>
          <p className="max-w-md text-sm leading-relaxed text-[#A49B8E]">
            {profile.ui.footer.subcopy[locale]}
          </p>
        </div>
      </motion.header>

      {/* Main 2-Column Inquiry Composer + Direct Channels */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Start Column: Project Brief Composer */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-2xl border border-[#D8BC8E]/22 bg-[#12110F] p-6 sm:p-8 lg:col-span-7"
        >
          <div className="mb-6 border-b border-[#D8BC8E]/15 pb-4">
            <p className="font-mono text-xs text-[#D8BC8E]">
              {locale === 'ar' ? 'ملخص المشروع' : 'Project Brief'}
            </p>
            <h2 className="mt-1 text-xl font-semibold text-[#F5EFE4]">
              {locale === 'ar'
                ? 'أخبرني عن مشروعك القادم'
                : 'Tell me about what you want to build'}
            </h2>
          </div>

          {submittedBrief ? (
            <div className="space-y-6" data-testid="inquiry-confirmation">
              <div className="rounded-xl border border-[#D8BC8E]/30 bg-[#0A0A0B] p-5">
                <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-[#D8BC8E]">
                  <Check className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {locale === 'ar'
                      ? 'ملخص مشروعك جاهز للإرسال'
                      : 'Your project brief is ready to send'}
                  </span>
                </div>
                <pre className="whitespace-pre-wrap font-mono text-xs leading-relaxed text-[#F5EFE4]/90">
                  {submittedBrief.text}
                </pre>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={submittedBrief.mailto}
                  className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-lg bg-[#D8BC8E] px-5 py-2.5 text-sm font-semibold text-[#09090A] transition-colors hover:bg-[#E8CFA4]"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {locale === 'ar'
                      ? 'فتح في تطبيق البريد'
                      : 'Open in Email App'}
                  </span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyBrief}
                  className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-lg border border-[#D8BC8E]/30 px-5 py-2.5 text-sm font-medium text-[#F5EFE4] transition-colors hover:border-[#D8BC8E] hover:text-[#D8BC8E] cursor-pointer"
                >
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {locale === 'ar' ? 'نسخ الملخص' : 'Copy Formatted Brief'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap px-3 py-2 text-sm text-[#A49B8E] transition-colors hover:text-[#F5EFE4] cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{locale === 'ar' ? 'تعديل أو بدء جديد' : 'Reset'}</span>
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              {/* Service Selector */}
              <fieldset>
                <legend className="mb-2.5 text-xs font-medium text-[#F5EFE4]">
                  {locale === 'ar' ? 'الخدمة المطلوبة' : 'Service Needed'}
                </legend>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {serviceOptions.map((option) => {
                    const selected = draft.serviceId === option.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        aria-pressed={selected}
                        onClick={() =>
                          setDraft((prev) => ({ ...prev, serviceId: option.id }))
                        }
                        className={`min-h-[44px] rounded-lg border px-3.5 py-2 text-start text-xs font-medium transition-colors cursor-pointer ${
                          selected
                            ? 'border-[#D8BC8E] bg-[#D8BC8E]/15 text-[#F5EFE4]'
                            : 'border-[#D8BC8E]/18 bg-[#0A0A0B] text-[#A49B8E] hover:border-[#D8BC8E]/40 hover:text-[#F5EFE4]'
                        }`}
                      >
                        {option.label[locale]}
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              {/* Language Scope & Timeline */}
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <fieldset>
                  <legend className="mb-2 text-xs font-medium text-[#F5EFE4]">
                    {locale === 'ar' ? 'دعم اللغات' : 'Language Scope'}
                  </legend>
                  <div className="flex items-center gap-1 rounded-lg border border-[#D8BC8E]/20 bg-[#0A0A0B] p-1">
                    {(
                      [
                        { id: 'en', label: { en: 'EN', ar: 'EN' } },
                        { id: 'ar', label: { en: 'AR', ar: 'عربي' } },
                        { id: 'bilingual', label: { en: 'EN + AR', ar: 'ثنائي' } },
                      ] as const
                    ).map((opt) => {
                      const active = draft.languageScope === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          aria-pressed={active}
                          onClick={() =>
                            setDraft((prev) => ({
                              ...prev,
                              languageScope: opt.id,
                            }))
                          }
                          className={`min-h-[36px] flex-1 whitespace-nowrap rounded-md px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#D8BC8E] text-[#09090A]'
                              : 'text-[#A49B8E] hover:text-[#F5EFE4]'
                          }`}
                        >
                          {opt.label[locale]}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                <div>
                  <label
                    htmlFor="inquiry-timeline"
                    className="mb-2 block text-xs font-medium text-[#F5EFE4]"
                  >
                    {locale === 'ar' ? 'الجدول الزمني المتوقع' : 'Target Timeline'}
                  </label>
                  <select
                    id="inquiry-timeline"
                    value={draft.timeline}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        timeline: e.target.value as ProjectInquiryDraft['timeline'],
                      }))
                    }
                    className="min-h-[44px] w-full rounded-lg border border-[#D8BC8E]/22 bg-[#0A0A0B] px-3.5 py-2 text-sm text-[#F5EFE4] focus:border-[#D8BC8E] focus:outline-none cursor-pointer"
                  >
                    <option value="urgent">
                      {locale === 'ar' ? 'أسبوع – أسبوعين' : '1–2 Weeks'}
                    </option>
                    <option value="standard">
                      {locale === 'ar' ? 'أسبوعين – 4 أسابيع' : '2–4 Weeks'}
                    </option>
                    <option value="flexible">
                      {locale === 'ar' ? 'مرن / تعاون مستمر' : 'Flexible / Ongoing'}
                    </option>
                  </select>
                </div>
              </div>

              {/* Name & Email */}
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="inquiry-name"
                    className="mb-2 block text-xs font-medium text-[#F5EFE4]"
                  >
                    {locale === 'ar' ? 'الاسم الكامل' : 'Your Name'}
                  </label>
                  <input
                    id="inquiry-name"
                    type="text"
                    required
                    value={draft.name}
                    onChange={(e) => {
                      setDraft((prev) => ({ ...prev, name: e.target.value }));
                      if (errors.name) {
                        setErrors((prev) => ({ ...prev, name: undefined }));
                      }
                    }}
                    placeholder={
                      locale === 'ar' ? 'مثال: أحمد طارق' : 'e.g. Sarah Ahmed'
                    }
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'inquiry-name-error' : undefined}
                    className="min-h-[44px] w-full rounded-lg border border-[#D8BC8E]/22 bg-[#0A0A0B] px-3.5 py-2.5 text-sm text-[#F5EFE4] placeholder:text-[#A49B8E]/60 focus:border-[#D8BC8E] focus:outline-none"
                  />
                  {errors.name && (
                    <p
                      id="inquiry-name-error"
                      role="alert"
                      className="mt-1.5 text-xs text-[#E8A38E]"
                    >
                      {errors.name[locale]}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="inquiry-email"
                    className="mb-2 block text-xs font-medium text-[#F5EFE4]"
                  >
                    {locale === 'ar' ? 'البريد الإلكتروني' : 'Email Address'}
                  </label>
                  <input
                    id="inquiry-email"
                    type="email"
                    required
                    value={draft.email}
                    onChange={(e) => {
                      setDraft((prev) => ({ ...prev, email: e.target.value }));
                      if (errors.email) {
                        setErrors((prev) => ({ ...prev, email: undefined }));
                      }
                    }}
                    placeholder="name@company.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'inquiry-email-error' : undefined}
                    className="min-h-[44px] w-full rounded-lg border border-[#D8BC8E]/22 bg-[#0A0A0B] px-3.5 py-2.5 text-sm text-[#F5EFE4] placeholder:text-[#A49B8E]/60 focus:border-[#D8BC8E] focus:outline-none"
                  />
                  {errors.email && (
                    <p
                      id="inquiry-email-error"
                      role="alert"
                      className="mt-1.5 text-xs text-[#E8A38E]"
                    >
                      {errors.email[locale]}
                    </p>
                  )}
                </div>
              </div>

              {/* Project Summary */}
              <div>
                <label
                  htmlFor="inquiry-details"
                  className="mb-2 block text-xs font-medium text-[#F5EFE4]"
                >
                  {locale === 'ar' ? 'تفاصيل المشروع' : 'Project Details'}
                </label>
                <textarea
                  id="inquiry-details"
                  rows={4}
                  required
                  value={draft.details}
                  onChange={(e) => {
                    setDraft((prev) => ({ ...prev, details: e.target.value }));
                    if (errors.details) {
                      setErrors((prev) => ({ ...prev, details: undefined }));
                    }
                  }}
                  placeholder={
                    locale === 'ar'
                      ? 'شارك رابط Figma إن وجد، نوع الصفحات المطلوبة، أو الأهداف الرئيسية للمشروع...'
                      : 'Share your goals, key pages, or a Figma link if you already have designs ready...'
                  }
                  aria-invalid={Boolean(errors.details)}
                  aria-describedby={
                    errors.details ? 'inquiry-details-error' : undefined
                  }
                  className="w-full rounded-lg border border-[#D8BC8E]/22 bg-[#0A0A0B] px-3.5 py-2.5 text-sm leading-relaxed text-[#F5EFE4] placeholder:text-[#A49B8E]/60 focus:border-[#D8BC8E] focus:outline-none"
                />
                {errors.details && (
                  <p
                    id="inquiry-details-error"
                    role="alert"
                    className="mt-1.5 text-xs text-[#E8A38E]"
                  >
                    {errors.details[locale]}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <button
                  type="submit"
                  className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-lg bg-[#D8BC8E] px-6 py-2.5 text-sm font-semibold text-[#09090A] transition-colors hover:bg-[#E8CFA4] cursor-pointer"
                >
                  <span>
                    {locale === 'ar'
                      ? 'تجهيز ملخص المشروع'
                      : 'Prepare Project Brief'}
                  </span>
                </button>

                <p className="font-mono text-[11px] text-[#A49B8E]">
                  {locale === 'ar'
                    ? 'بدون نماذج معقدة — يُجهّز رسالة بريد واضحة فوراً'
                    : 'Generates a clean, ready-to-send email brief'}
                </p>
              </div>
            </form>
          )}
        </motion.div>

        {/* End Column: Direct Contact Channels & Live Timezone */}
        <motion.aside
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col justify-between gap-6 lg:col-span-5"
        >
          <div className="relative overflow-hidden rounded-2xl border border-[#D8BC8E]/22 bg-[#12110F] p-6 sm:p-8">
            <div className="pointer-events-none absolute inset-0 opacity-40">
              <GoldSilkRibbon className="h-full w-full" />
            </div>

            <div className="relative z-10">
              <p className="mb-2 font-mono text-xs text-[#D8BC8E]">
                {profile.availability.label[locale]}
              </p>
              <h2 className="mb-4 text-2xl font-semibold text-[#F5EFE4]">
                {locale === 'ar' ? 'قنوات التواصل المباشرة' : 'Direct Channels'}
              </h2>

              <div className="space-y-4 border-y border-[#D8BC8E]/15 py-5">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <Mail
                      className="h-4 w-4 shrink-0 text-[#D8BC8E]"
                      aria-hidden="true"
                    />
                    <span className="truncate font-mono text-xs text-[#F5EFE4] sm:text-sm">
                      {profile.contact.email}
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={handleCopyEmailClick}
                    className="inline-flex min-h-[42px] items-center gap-2 whitespace-nowrap rounded-lg bg-[#D8BC8E] px-4 py-2 text-xs font-semibold text-[#09090A] transition-colors hover:bg-[#E8CFA4] cursor-pointer"
                  >
                    {copiedEmailLocal ? (
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                    <span>
                      {copiedEmailLocal
                        ? locale === 'ar'
                          ? 'تم النسخ'
                          : 'Copied'
                        : profile.ui.footer.copyEmail[locale]}
                    </span>
                  </button>

                  <a
                    href={`mailto:${profile.contact.email}`}
                    className="inline-flex min-h-[42px] items-center gap-2 whitespace-nowrap rounded-lg border border-[#D8BC8E]/30 px-4 py-2 text-xs font-medium text-[#F5EFE4] transition-colors hover:border-[#D8BC8E] hover:text-[#D8BC8E]"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{profile.ui.footer.sendEmail[locale]}</span>
                  </a>
                </div>
              </div>

              {/* LinkedIn & GitHub Direct Links */}
              <div className="mt-5 space-y-3">
                <a
                  href={profile.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[44px] items-center justify-between gap-3 rounded-xl border border-[#D8BC8E]/15 bg-[#0A0A0B]/90 px-4 py-3 text-sm text-[#F5EFE4] transition-colors hover:border-[#D8BC8E]/45 hover:text-[#D8BC8E]"
                >
                  <span className="flex min-w-0 items-center gap-3">
                    <Linkedin
                      className="h-4 w-4 shrink-0 text-[#D8BC8E]"
                      aria-hidden="true"
                    />
                    <span className="truncate font-mono text-xs">
                      linkedin.com/in/mahmoud-ahmed-frontend
                    </span>
                  </span>
                  <ExternalLink
                    className="h-3.5 w-3.5 shrink-0 text-[#A49B8E]"
                    aria-hidden="true"
                  />
                </a>

                <a
                  href={profile.contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[44px] items-center justify-between gap-3 rounded-xl border border-[#D8BC8E]/15 bg-[#0A0A0B]/90 px-4 py-3 text-sm text-[#F5EFE4] transition-colors hover:border-[#D8BC8E]/45 hover:text-[#D8BC8E]"
                >
                  <span className="flex min-w-0 items-center gap-3">
                    <Github
                      className="h-4 w-4 shrink-0 text-[#D8BC8E]"
                      aria-hidden="true"
                    />
                    <span className="truncate font-mono text-xs">
                      github.com/mahmoud4561
                    </span>
                  </span>
                  <ExternalLink
                    className="h-3.5 w-3.5 shrink-0 text-[#A49B8E]"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>
          </div>

          {/* Location & Local Time Card */}
          <div className="rounded-2xl border border-[#D8BC8E]/18 bg-[#12110F] p-6">
            <p className="mb-4 font-mono text-xs text-[#D8BC8E]">
              {locale === 'ar' ? 'التوقيت المحلي والموقع' : 'Location & Timezone'}
            </p>
            <dl className="space-y-3 text-sm">
              <div className="flex items-center justify-between gap-2 border-b border-[#D8BC8E]/10 pb-2.5">
                <dt className="flex items-center gap-2 text-[#A49B8E]">
                  <MapPin className="h-3.5 w-3.5 text-[#D8BC8E]" aria-hidden="true" />
                  <span>{locale === 'ar' ? 'المدينة' : 'Location'}</span>
                </dt>
                <dd className="font-medium text-[#F5EFE4]">
                  {profile.location.city[locale]}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="flex items-center gap-2 text-[#A49B8E]">
                  <Clock className="h-3.5 w-3.5 text-[#D8BC8E]" aria-hidden="true" />
                  <span>{locale === 'ar' ? 'الوقت الآن في سوهاج' : 'Local Time'}</span>
                </dt>
                <dd className="font-mono text-xs tabular-nums text-[#D8BC8E]">
                  {sohagTime} (Africa/Cairo)
                </dd>
              </div>
            </dl>
          </div>
        </motion.aside>
      </div>

      {/* Quiet Copyright Row */}
      <footer className="mt-14 border-t border-[#D8BC8E]/15 pt-8">
        <p className="text-center font-mono text-xs text-[#A49B8E]/75">
          {profile.ui.footer.copyright[locale]}
        </p>
      </footer>
    </div>
  );
}
