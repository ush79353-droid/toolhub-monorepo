import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const WAINSCOTING_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'Wainscoting Layout' },
  { id: 'formula', label: 'Panel Equations' },
  { id: 'faq', label: 'FAQ' },
];

export const WAINSCOTING_FAQS = [
  {
    question: 'What is shadow box spacing?',
    answer:
      'Shadow box treats end margins like panel spacing, so wall length L = n·w + (n+1)·s.',
  },
] as const;
