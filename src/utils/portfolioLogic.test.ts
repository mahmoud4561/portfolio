import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildInquiryBriefText,
  buildInquiryMailtoUrl,
  buildTelemetryCsv,
  calculateWeightedSimilarity,
  filterAndSortAnalogSites,
  filterCommands,
  formatSohagTime,
  parseRouteView,
  routeToPath,
  validateProjectInquiry,
  type CommandItem,
} from './portfolioLogic';
import { analogSites } from '../data/projects';

test('calculateWeightedSimilarity applies 45% geology, 25% climate, 30% terrain weighting', () => {
  // 96 * 0.45 + 95 * 0.25 + 91 * 0.30 = 43.2 + 23.75 + 27.3 = 94.25 -> 94.3
  assert.equal(calculateWeightedSimilarity(96, 95, 91), 94.3);
  assert.equal(calculateWeightedSimilarity(100, 100, 100), 100);
  assert.equal(calculateWeightedSimilarity(-10, 120, 50), 40);
});

test('filterAndSortAnalogSites filters by target body and sorts accurately', () => {
  const moonSites = filterAndSortAnalogSites(analogSites, 'Moon', 'similarity');
  assert.equal(moonSites.length, 1);
  assert.equal(moonSites[0]?.id, 'haughton');

  const byElevation = filterAndSortAnalogSites(analogSites, 'All', 'elevation');
  assert.equal(byElevation[0]?.id, 'ladakh');
  assert.equal(byElevation[byElevation.length - 1]?.id, 'badwater');

  const byTemp = filterAndSortAnalogSites(analogSites, 'Mars', 'temp');
  assert.equal(byTemp[0]?.id, 'ladakh');
});

test('filterCommands matches English, Arabic, and keyword queries', () => {
  const commands: CommandItem[] = [
    {
      id: 'copy-email',
      group: 'actions',
      label: { en: 'Copy Email', ar: 'نسخ البريد الإلكتروني' },
      keywords: ['mail', 'contact', 'gmail'],
    },
    {
      id: 'work-terramatch',
      group: 'navigation',
      label: { en: 'Featured Work: TerraMatch', ar: 'المشروع الرئيسي: TerraMatch' },
      keywords: ['nasa', 'globe', 'case study'],
    },
  ];

  assert.equal(filterCommands(commands, '').length, 2);
  assert.equal(filterCommands(commands, 'nasa')[0]?.id, 'work-terramatch');
  assert.equal(filterCommands(commands, 'البريد')[0]?.id, 'copy-email');
  assert.equal(filterCommands(commands, 'nonexistent').length, 0);
});

test('buildTelemetryCsv produces header and formatted site rows', () => {
  const csv = buildTelemetryCsv(analogSites.slice(0, 2));
  const lines = csv.split('\n');
  assert.equal(lines.length, 3);
  assert.match(lines[0], /^Site,Target,Latitude,Longitude,Elevation_m,MeanTemp_C,Similarity_Score,Agencies$/);
  assert.match(lines[1], /"Atacama Desert",Mars,-24\.50,-69\.25,2480,11\.4,94\.3,"NASA \/ ESA"/);
});

test('parseRouteView and routeToPath resolve all portfolio routes including locale prefixes', () => {
  assert.deepEqual(parseRouteView('/'), { view: 'home' });
  assert.deepEqual(parseRouteView('/work'), { view: 'work' });
  assert.deepEqual(parseRouteView('/ar/work/'), { view: 'work' });
  assert.deepEqual(parseRouteView('/work/terramatch'), {
    view: 'case-study',
    slug: 'terramatch',
  });
  assert.deepEqual(parseRouteView('/ar/work/terramatch/'), {
    view: 'case-study',
    slug: 'terramatch',
  });
  assert.deepEqual(parseRouteView('/services'), { view: 'services' });
  assert.deepEqual(parseRouteView('/en/about'), { view: 'about' });
  assert.deepEqual(parseRouteView('/experience'), { view: 'experience' });
  assert.deepEqual(parseRouteView('/contact'), { view: 'contact' });
  assert.equal(routeToPath({ view: 'services' }), '/services');
  assert.equal(routeToPath({ view: 'case-study', slug: 'terramatch' }), '/work/terramatch');
});

test('validateProjectInquiry enforces required fields and rejects malformed email', () => {
  const emptyResult = validateProjectInquiry({
    name: '',
    email: 'invalid-email',
    serviceId: 'landing-pages',
    languageScope: 'bilingual',
    timeline: 'standard',
    details: 'Too short',
  });
  assert.equal(emptyResult.valid, false);
  assert.ok(emptyResult.errors.name);
  assert.ok(emptyResult.errors.email);
  assert.ok(emptyResult.errors.details);

  const validResult = validateProjectInquiry({
    name: 'Omar Hassan',
    email: 'omar@studio.dev',
    serviceId: 'figma-to-code',
    languageScope: 'bilingual',
    timeline: 'standard',
    details: 'We need a bilingual marketing landing page implemented from Figma.',
  });
  assert.equal(validResult.valid, true);
  assert.equal(Object.keys(validResult.errors).length, 0);
});

test('buildInquiryBriefText and buildInquiryMailtoUrl format EN and AR inquiries', () => {
  const draft = {
    name: 'Omar Hassan',
    email: 'omar@studio.dev',
    serviceId: 'figma-to-code',
    languageScope: 'bilingual' as const,
    timeline: 'standard' as const,
    details: 'Bilingual SaaS web app built with React and Tailwind CSS.',
  };

  const enBrief = buildInquiryBriefText(draft, 'Figma to Code', 'en');
  assert.match(enBrief, /Name: Omar Hassan/);
  assert.match(enBrief, /Service: Figma to Code/);
  assert.match(enBrief, /Bilingual \(EN \/ AR\)/);

  const arBrief = buildInquiryBriefText(draft, 'تحويل التصميمات إلى كود', 'ar');
  assert.match(arBrief, /الاسم: Omar Hassan/);
  assert.match(arBrief, /تحويل التصميمات إلى كود/);

  const mailto = buildInquiryMailtoUrl(
    draft,
    'mahmoud.abd.elzaher2006@gmail.com',
    'Figma to Code',
    'en'
  );
  assert.ok(mailto.startsWith('mailto:mahmoud.abd.elzaher2006@gmail.com?subject='));
});

test('formatSohagTime returns a non-empty Cairo time string in EN and AR', () => {
  const sampleDate = new Date('2026-06-15T14:30:00Z');
  const enTime = formatSohagTime(sampleDate, 'en');
  const arTime = formatSohagTime(sampleDate, 'ar');
  assert.ok(enTime.length > 0);
  assert.ok(arTime.length > 0);
});
