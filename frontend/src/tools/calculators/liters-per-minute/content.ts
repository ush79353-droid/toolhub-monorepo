import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const LITERS_PER_MINUTE_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'L/min' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const LITERS_PER_MINUTE_FAQS = [
  {
    question: 'How do I convert mm²·m/s to L/min?',
    answer:
      'Multiply by 0.06. Example: 100 mm² × 2 m/s → 12 L/min.',
  },
] as const;
