import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const LANDSCAPE_ROCK_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'How to Calculate Landscape Rock' },
  { id: 'formula', label: 'Volume Formulas' },
  { id: 'faq', label: 'FAQ' },
];

export const LANDSCAPE_ROCK_FAQS = [
  {
    question: 'Why add a waste factor?',
    answer:
      'Omni defaults to about 10% extra volume for settling and uneven ground. Adjust the waste percentage for flat beds or rough grade.',
  },
] as const;
