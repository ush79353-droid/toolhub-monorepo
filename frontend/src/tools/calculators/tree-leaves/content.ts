import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const TREE_LEAVES_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const TREE_LEAVES_FAQS = [
  {
    question: 'What is LAI?',
    answer:
      'Leaf area index — total leaf area per unit ground area under the crown.',
  },
  {
    question: 'How do bags get estimated?',
    answer:
      'From the volume density of a sample squashed leaf ball, scaled to all leaves.',
  },
] as const;
