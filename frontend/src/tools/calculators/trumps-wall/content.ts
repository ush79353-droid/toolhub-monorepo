import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const TRUMPS_WALL_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'About this estimate' },
  { id: 'formula', label: 'Cost model' },
  { id: 'faq', label: 'FAQ' },
];

export const TRUMPS_WALL_FAQS = [
  {
    question: 'Is this a real construction bid?',
    answer:
      'No. It reproduces Omni Calculator’s historical illustrative research model in USD for education and comparison only.',
  },
] as const;
