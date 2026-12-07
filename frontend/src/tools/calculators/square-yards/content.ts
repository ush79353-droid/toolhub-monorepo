import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const SQUARE_YARDS_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'Square yards' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const SQUARE_YARDS_FAQS = [
  {
    question: 'How many square yards in a square metre?',
    answer: 'About 1.196 yd² (1 ÷ 0.83612736).',
  },
] as const;
