import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const TREE_HEIGHT_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const TREE_HEIGHT_FAQS = [
  {
    question: 'When do I use below vs elevated?',
    answer:
      'Below/level when the base is at or below eye level; elevated when the tree base is uphill from you.',
  },
  {
    question: 'What units are angles?',
    answer: 'Degrees from horizontal, measured with a clinometer or similar.',
  },
] as const;
