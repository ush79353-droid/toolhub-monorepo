import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const INSULATION_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'What R-Value Means' },
  { id: 'formula', label: 'How Total R Is Calculated' },
  { id: 'faq', label: 'FAQ' },
];

export const INSULATION_FAQS = [
  {
    question: 'How do I convert US R to RSI?',
    answer:
      'Divide US R by 5.6785917 (or multiply by 0.176110). This calculator shows the unit that matches your preferred measurement system.',
  },
] as const;
