import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const CONCRETE_COLUMN_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'Concrete Columns' },
  { id: 'formula', label: 'Volume' },
  { id: 'faq', label: 'FAQ' },
];

export const CONCRETE_COLUMN_FAQS = [
  {
    question: 'Volume of a 30 cm diameter × 3 m round column?',
    answer: 'V = π·(0.15)²·3 ≈ 0.212 m³ per column.',
  },
] as const;
