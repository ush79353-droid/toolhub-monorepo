import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const TREE_VALUE_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const TREE_VALUE_FAQS = [
  {
    question: 'What currency is shown?',
    answer: 'USD educational estimate from Omni species basic values.',
  },
  {
    question: 'Is this an appraisal?',
    answer: 'No — use a qualified appraiser for insurance or legal valuation.',
  },
] as const;
