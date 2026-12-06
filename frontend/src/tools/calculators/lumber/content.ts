import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const LUMBER_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'How to Calculate Lumber' },
  { id: 'formula', label: 'Volume and Length Formulas' },
  { id: 'faq', label: 'FAQ' },
];

export const LUMBER_FAQS = [
  {
    question: 'What is the volume of 10 boards measuring 2 m × 0.3 m × 0.05 m?',
    answer:
      'One board is 0.03 m³. Ten boards total 0.3 m³. Total length is 20 m.',
  },
] as const;
