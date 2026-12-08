import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const TAP_WATER_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const TAP_WATER_FAQS = [
  {
    question: 'Are multi-year savings discounted?',
    answer:
      'No. Savings are undiscounted: daily cost difference × 365.25 × years.',
  },
  {
    question: 'What bottle size is assumed?',
    answer:
      'Default capacity is 500 mL. Change it to match the bottles you buy.',
  },
] as const;
