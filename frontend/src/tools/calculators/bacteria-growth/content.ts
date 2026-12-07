import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const BACTERIA_GROWTH_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Formulas' },
  { id: 'faq', label: 'FAQ' },
];

export const BACTERIA_GROWTH_FAQS = [
  {
    question: 'Which values do I need?',
    answer:
      'Enter any three of N(0), N(t), elapsed time, and growth rate (or doubling time in place of rate). The rest are solved.',
  },
  {
    question: 'Continuous or discrete growth?',
    answer:
      'This tool uses continuous exponential N=N₀e^(rt) as specified for the calculator. Discrete (1+r)^t models differ slightly.',
  },
] as const;
