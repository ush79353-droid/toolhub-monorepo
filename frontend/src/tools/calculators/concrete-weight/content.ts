import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const CONCRETE_WEIGHT_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'Concrete Weight' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const CONCRETE_WEIGHT_FAQS = [
  {
    question: 'Weight of 15 m³ Portland concrete?',
    answer: '15 × 2,300 = 34,500 kg.',
  },
] as const;
