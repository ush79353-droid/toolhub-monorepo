import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const WATER_SOLUBLE_FERTILIZER_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const WATER_SOLUBLE_FERTILIZER_FAQS = [
  {
    question: 'Why is elemental sum less than N+P+K on the bag?',
    answer:
      'Bag P and K are usually listed as P₂O₅ and K₂O. Elemental P and K are smaller after conversion.',
  },
  {
    question: 'How is fertilizer rate calculated?',
    answer:
      'rate (mg/L) = (target ppm ÷ element %) × 100; multiply by solution volume for grams.',
  },
] as const;
