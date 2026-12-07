import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const SQUARE_METER_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'What Is a Square Meter?' },
  { id: 'formula', label: 'Area by Shape' },
  { id: 'faq', label: 'FAQ' },
];

export const SQUARE_METER_FAQS = [
  {
    question: 'What is the area of a 5 m by 2 m garden?',
    answer: '5 × 2 = 10 m².',
  },
  {
    question: 'What is the area of a UFC octagon with 3.8 m sides?',
    answer:
      'Regular octagon area = 2 × (1 + √2) × side² ≈ 69.72 m² for a 3.8 m side.',
  },
] as const;
