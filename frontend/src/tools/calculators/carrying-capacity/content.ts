import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const CARRYING_CAPACITY_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const CARRYING_CAPACITY_FAQS = [
  {
    question: 'What is Cp?',
    answer:
      'Change in population — Omni’s symbol for the instantaneous growth rate dN/dt in the logistic model.',
  },
  {
    question: 'When is K undefined?',
    answer:
      'If Cp ≥ r·N, the logistic equation cannot yield a positive finite carrying capacity.',
  },
] as const;
