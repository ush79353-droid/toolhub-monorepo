import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const CAT_BMI_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to measure' },
  { id: 'formula', label: 'FBMI formula' },
  { id: 'faq', label: 'FAQ' },
];

export const CAT_BMI_FAQS = [
  {
    question: 'What do FBMI ranges mean?',
    answer:
      'Under 15 underweight; 15–29.9 normal; 30–41.9 overweight; 42+ obese on the Omni feline chart.',
  },
  {
    question: 'Is this the same as human BMI?',
    answer:
      'No. FBMI uses rib-cage circumference and lower-leg length, not weight ÷ height².',
  },
] as const;
