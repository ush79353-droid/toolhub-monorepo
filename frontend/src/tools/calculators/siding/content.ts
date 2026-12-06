import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const SIDING_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'Siding Area' },
  { id: 'formula', label: 'Net Area Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const SIDING_FAQS = [
  {
    question: 'How is gable area calculated?',
    answer:
      'A triangular gable uses width × height / 2, then subtracts openings and applies the waste factor.',
  },
] as const;
