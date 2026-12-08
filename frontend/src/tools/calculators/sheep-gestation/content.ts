import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const SHEEP_GESTATION_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const SHEEP_GESTATION_FAQS = [
  {
    question: 'How long is sheep gestation?',
    answer:
      'Omni uses about 147 days on average, with a typical window of 142–152 days.',
  },
  {
    question: 'Can I enter either date?',
    answer:
      'Yes — mating and lambing update each other using the 147-day average.',
  },
] as const;
