import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const ANNEALING_TEMPERATURE_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const ANNEALING_TEMPERATURE_FAQS = [
  {
    question: 'Which primer Tm should I enter?',
    answer:
      'Use the melting temperature of the less stable (lower-Tm) primer. The formula weights that primer Tm at 0.3.',
  },
  {
    question: 'Is Ta* final for my PCR?',
    answer:
      'No — it is a starting estimate. Sequence, salt, and enzyme chemistry still require empirical optimization.',
  },
] as const;
