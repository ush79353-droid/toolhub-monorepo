import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const CORN_YIELD_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const CORN_YIELD_FAQS = [
  {
    question: 'What is the 1/1000-acre sample?',
    answer:
      'Count ears in a plot equal to 1/1000 acre, measure typical kernels per ear, then scale by 1000 to estimate per-acre kernel production.',
  },
  {
    question: 'Which kernel size should I choose?',
    answer:
      'Omni uses 120,000 (small), 90,000 (medium), or 80,000 (large) kernels per bushel. Medium is the default.',
  },
] as const;
