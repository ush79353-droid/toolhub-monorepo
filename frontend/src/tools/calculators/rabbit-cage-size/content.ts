import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const RABBIT_CAGE_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const RABBIT_CAGE_FAQS = [
  {
    question: 'How is minimum length calculated?',
    answer: 'Length = 3 × one-hop distance so the rabbit can take three hops.',
  },
  {
    question: 'What about height?',
    answer: 'Minimum height is 1.5 × the rabbit’s standing height.',
  },
] as const;
