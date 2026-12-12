import type { Locale, LocalizedText } from '../data/profile';
import type { AnalogSiteTelemetry } from '../data/projects';

export type CommandGroupId = 'actions' | 'navigation' | 'external';

export interface CommandItem {
  id: string;
  group: CommandGroupId;
  label: LocalizedText;
  keywords: string[];
  shortcut?: string;
}

export type PageRoute =
  | { view: 'home' }
  | { view: 'work' }
  | { view: 'case-study'; slug: string }
  | { view: 'services' }
  | { view: 'about' }
  | { view: 'experience' }
  | { view: 'contact' };

export type TargetBodyFilter = 'All' | 'Mars' | 'Moon';
export type AnalogSortKey = 'similarity' | 'elevation' | 'temp';

export interface ProjectInquiryDraft {
  name: string;
  email: string;
  serviceId: string;
  languageScope: 'en' | 'ar' | 'bilingual';
  timeline: 'urgent' | 'standard' | 'flexible';
  details: string;
}

export interface ProjectInquiryValidation {
  valid: boolean;
  errors: Partial<Record<'name' | 'email' | 'details', LocalizedText>>;
}

/**
 * Calibrated planetary analog similarity score:
 * 45% Geology + 25% Climate + 30% Terrain
 */
export function calculateWeightedSimilarity(
  geology: number,
  climate: number,
  terrain: number
): number {
  const clampedG = Math.max(0, Math.min(100, geology));
  const clampedC = Math.max(0, Math.min(100, climate));
  const clampedT = Math.max(0, Math.min(100, terrain));
  return Math.round((clampedG * 0.45 + clampedC * 0.25 + clampedT * 0.3) * 10) / 10;
}

/**
 * Filters and sorts TerraMatch planetary analog sites for the Work page comparison explorer.
 */
export function filterAndSortAnalogSites(
  sites: AnalogSiteTelemetry[],
  targetFilter: TargetBodyFilter,
  sortBy: AnalogSortKey
): AnalogSiteTelemetry[] {
  const filtered =
    targetFilter === 'All'
      ? [...sites]
      : sites.filter((site) => site.targetBody === targetFilter);

  return filtered.sort((a, b) => {
    if (sortBy === 'elevation') {
      return b.elevationMeters - a.elevationMeters;
    }
    if (sortBy === 'temp') {
      return a.meanTempC - b.meanTempC;
    }
    const scoreA = calculateWeightedSimilarity(
      a.geologyScore,
      a.climateScore,
      a.terrainScore
    );
    const scoreB = calculateWeightedSimilarity(
      b.geologyScore,
      b.climateScore,
      b.terrainScore
    );
    return scoreB - scoreA;
  });
}

/**
 * Filters bilingual command palette items against a search query across
 * English label, Arabic label, and keyword metadata.
 */
export function filterCommands(items: CommandItem[], query: string): CommandItem[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return items;

  return items.filter((item) => {
    const haystack = [
      item.label.en,
      item.label.ar,
      ...item.keywords,
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(normalized);
  });
}

/**
 * Builds RFC-4180 compliant CSV telemetry export for TerraMatch analog sites.
 */
export function buildTelemetryCsv(sites: AnalogSiteTelemetry[]): string {
  const header = [
    'Site',
    'Target',
    'Latitude',
    'Longitude',
    'Elevation_m',
    'MeanTemp_C',
    'Similarity_Score',
    'Agencies',
  ].join(',');

  const rows = sites.map((site) => {
    const score = calculateWeightedSimilarity(
      site.geologyScore,
      site.climateScore,
      site.terrainScore
    );
    return [
      `"${site.name}"`,
      site.targetBody,
      site.lat.toFixed(2),
      site.lon.toFixed(2),
      site.elevationMeters,
      site.meanTempC.toFixed(1),
      score.toFixed(1),
      `"${site.agencies.join(' / ')}"`,
    ].join(',');
  });

  return [header, ...rows].join('\n');
}

/**
 * Formats live Cairo/Sohag time in tabular-friendly HH:MM format.
 */
export function formatSohagTime(date: Date, locale: Locale): string {
  return new Intl.DateTimeFormat(locale === 'ar' ? 'ar-EG' : 'en-US', {
    timeZone: 'Africa/Cairo',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  }).format(date);
}

/**
 * Parses URL pathname into one of the portfolio's complete routes:
 * /, /work, /work/:slug, /services, /about, /experience, /contact
 * Also supports optional /en or /ar locale prefixes.
 */
export function parseRouteView(pathname: string): PageRoute {
  const cleaned = pathname
    .replace(/\/+$/, '')
    .replace(/^\/(en|ar)(?=\/|$)/i, '');

  const caseStudyMatch = cleaned.match(/^\/work\/([a-z0-9-]+)$/i);
  if (caseStudyMatch && caseStudyMatch[1]) {
    return { view: 'case-study', slug: caseStudyMatch[1].toLowerCase() };
  }

  switch (cleaned.toLowerCase()) {
    case '/work':
      return { view: 'work' };
    case '/services':
      return { view: 'services' };
    case '/about':
      return { view: 'about' };
    case '/experience':
      return { view: 'experience' };
    case '/contact':
      return { view: 'contact' };
    default:
      return { view: 'home' };
  }
}

/**
 * Serializes a PageRoute to a canonical URL path.
 */
export function routeToPath(route: PageRoute): string {
  switch (route.view) {
    case 'home':
      return '/';
    case 'work':
      return '/work';
    case 'case-study':
      return `/work/${route.slug}`;
    case 'services':
      return '/services';
    case 'about':
      return '/about';
    case 'experience':
      return '/experience';
    case 'contact':
      return '/contact';
  }
}

/**
 * Validates freelance project brief fields without substituting fallback values.
 */
export function validateProjectInquiry(
  draft: ProjectInquiryDraft
): ProjectInquiryValidation {
  const errors: ProjectInquiryValidation['errors'] = {};
  const trimmedName = draft.name.trim();
  const trimmedEmail = draft.email.trim();
  const trimmedDetails = draft.details.trim();

  if (trimmedName.length < 2) {
    errors.name = {
      en: 'Please enter your name (at least 2 characters).',
      ar: 'يرجى كتابة اسمك (حرفان على الأقل).',
    };
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(trimmedEmail)) {
    errors.email = {
      en: 'Please enter a valid email address.',
      ar: 'يرجى إدخال بريد إلكتروني صحيح.',
    };
  }

  if (trimmedDetails.length < 15) {
    errors.details = {
      en: 'Please share a brief overview of your project (at least 15 characters).',
      ar: 'يرجى كتابة نبذة مختصرة عن مشروعك (15 حرفاً على الأقل).',
    };
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

/**
 * Formats a clean, structured project inquiry brief for clipboard copy or email body.
 */
export function buildInquiryBriefText(
  draft: ProjectInquiryDraft,
  serviceLabel: string,
  locale: Locale
): string {
  const langLabels: Record<ProjectInquiryDraft['languageScope'], LocalizedText> = {
    en: { en: 'English (LTR)', ar: 'إنجليزي (LTR)' },
    ar: { en: 'Arabic (RTL)', ar: 'عربي (RTL)' },
    bilingual: { en: 'Bilingual (EN / AR)', ar: 'ثنائي اللغة (EN / AR)' },
  };

  const timelineLabels: Record<ProjectInquiryDraft['timeline'], LocalizedText> = {
    urgent: { en: '1–2 Weeks', ar: 'أسبوع إلى أسبوعين' },
    standard: { en: '2–4 Weeks', ar: 'أسبوعين إلى 4 أسابيع' },
    flexible: { en: 'Flexible / Ongoing', ar: 'مرن / مستمر' },
  };

  if (locale === 'ar') {
    return [
      `الاسم: ${draft.name.trim()}`,
      `البريد الإلكتروني: ${draft.email.trim()}`,
      `الخدمة المطلوبة: ${serviceLabel}`,
      `اللغة والاتجاه: ${langLabels[draft.languageScope].ar}`,
      `الجدول الزمني: ${timelineLabels[draft.timeline].ar}`,
      '',
      'تفاصيل المشروع:',
      draft.details.trim(),
    ].join('\n');
  }

  return [
    `Name: ${draft.name.trim()}`,
    `Email: ${draft.email.trim()}`,
    `Service: ${serviceLabel}`,
    `Language Scope: ${langLabels[draft.languageScope].en}`,
    `Timeline: ${timelineLabels[draft.timeline].en}`,
    '',
    'Project Overview:',
    draft.details.trim(),
  ].join('\n');
}

/**
 * Generates a properly URL-encoded mailto: link for sending a structured project inquiry.
 */
export function buildInquiryMailtoUrl(
  draft: ProjectInquiryDraft,
  recipientEmail: string,
  serviceLabel: string,
  locale: Locale
): string {
  const subject =
    locale === 'ar'
      ? `استفسار مشروع فريلانس: ${serviceLabel} — ${draft.name.trim()}`
      : `Freelance Project Inquiry: ${serviceLabel} — ${draft.name.trim()}`;
  const body = buildInquiryBriefText(draft, serviceLabel, locale);
  return `mailto:${recipientEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
