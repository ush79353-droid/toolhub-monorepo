import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const SWINE_GESTATION_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const SWINE_GESTATION_FAQS = [
  {
    question: 'How long is swine gestation?',
    answer:
      'Omni uses 114 days on average, with a typical window of 112–120 days.',
  },
  {
    question: 'Can I enter either date?',
    answer:
      'Yes — breeding and farrowing update each other using the 114-day average.',
  },
] as const;
