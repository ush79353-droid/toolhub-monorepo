import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const HORSE_GESTATION_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const HORSE_GESTATION_FAQS = [
  {
    question: 'How long is horse gestation?',
    answer:
      'Omni uses a 338-day midpoint with an estimated foaling window from day 331 to day 346 after mating.',
  },
  {
    question: 'Can I enter either date?',
    answer:
      'Yes — edit mating date to estimate foaling, or edit foaling date to back-calculate mating (+/− 338 days).',
  },
] as const;
