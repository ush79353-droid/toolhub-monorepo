import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const ACRES_PER_HOUR_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Formulas' },
  { id: 'faq', label: 'FAQ' },
];

export const ACRES_PER_HOUR_FAQS = [
  {
    question: 'What overlap should I use?',
    answer:
      'Mowing and tillage often use about 10%. Use 0% when passes do not overlap. Raise the value for tight or obstacle-filled plots.',
  },
  {
    question: 'Why is my real time longer?',
    answer:
      'Turns, headlands, and obstacles are not in the straight-line formula. Large rectangular fields match the estimate best.',
  },
] as const;
