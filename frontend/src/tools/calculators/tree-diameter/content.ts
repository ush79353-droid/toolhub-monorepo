import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const TREE_DIAMETER_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const TREE_DIAMETER_FAQS = [
  {
    question: 'How is multi-stem diameter combined?',
    answer:
      'Equivalent diameter is the square root of the sum of each stem diameter squared.',
  },
  {
    question: 'What is diameter under bark?',
    answer: 'DUB = diameter over bark minus twice the bark thickness.',
  },
] as const;
