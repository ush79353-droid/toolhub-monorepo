import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const BOARD_FOOT_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'Board Feet' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const BOARD_FOOT_FAQS = [
  {
    question: 'How many BF in five 1.25×10×8 ft boards?',
    answer: 'Per board 8×10×1.25/12 ≈ 8.333 BF; total ≈ 41.67 BF.',
  },
] as const;
