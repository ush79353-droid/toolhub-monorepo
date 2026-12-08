import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const PLASTIC_FOOTPRINT_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const PLASTIC_FOOTPRINT_FAQS = [
  {
    question: 'How is lifetime plastic estimated?',
    answer:
      'Annual mass is multiplied by 75 years — Omni’s average lifetime horizon for this calculator.',
  },
  {
    question: 'Are the item weights exact?',
    answer:
      'No. Each item uses Omni’s average grams-per-item factor. Real products vary; results are estimates.',
  },
] as const;
