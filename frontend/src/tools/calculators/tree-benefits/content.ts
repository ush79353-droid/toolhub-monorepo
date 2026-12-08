import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const TREE_BENEFITS_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const TREE_BENEFITS_FAQS = [
  {
    question: 'Where do I measure circumference?',
    answer:
      'About 1.35 m (4.43 ft) above the ground — Omni’s breast-height guidance for this tool.',
  },
  {
    question: 'Are money values guarantees?',
    answer:
      'No. The USD figure is Omni’s illustrative factor ($23.56 per tree-year), not a market offset price.',
  },
] as const;
