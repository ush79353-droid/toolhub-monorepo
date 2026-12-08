import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const GLOBAL_PLASTIC_POLICY_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const GLOBAL_PLASTIC_POLICY_FAQS = [
  {
    question: 'Where do the Mt/year numbers come from?',
    answer:
      'Omni’s regional plastic fate table (recycled, landfilled, mismanaged, incinerated) plus ocean tonnes.',
  },
  {
    question: 'Are policy cuts guaranteed?',
    answer:
      'No. Ban/reduce/recycle/producer percentages are Omni scenario levers for illustration only.',
  },
] as const;
