import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const GALLONS_PER_SQUARE_FOOT_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'Gallons / ft²' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const GALLONS_PER_SQUARE_FOOT_FAQS = [
  {
    question: 'US gallons for 100 ft² at 1 ft depth?',
    answer: '100 × 1 × 7.48051948 ≈ 748.05 US gal (~7.4805 gal/ft²).',
  },
] as const;
