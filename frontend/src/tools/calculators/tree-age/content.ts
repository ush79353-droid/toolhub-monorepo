import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const TREE_AGE_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const TREE_AGE_FAQS = [
  {
    question: 'Where do I measure?',
    answer:
      'At breast height — about 1.4 m (4.5 ft) above the ground around the trunk.',
  },
  {
    question: 'Why inches in the formula?',
    answer:
      'Omni growth factors are defined for diameter in inches; we convert from cm.',
  },
] as const;
