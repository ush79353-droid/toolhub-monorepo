import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const K_FACTOR_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'What the K-Factor Is' },
  { id: 'formula', label: 'Bend Allowance Formulas' },
  { id: 'faq', label: 'FAQ' },
];

export const K_FACTOR_FAQS = [
  {
    question: 'What is a typical K-factor?',
    answer:
      'Many mild-steel air bends use K around 0.33–0.50 depending on radius and process. Always confirm with your shop’s bend tables.',
  },
] as const;
