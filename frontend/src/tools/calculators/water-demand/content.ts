import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const WATER_DEMAND_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const WATER_DEMAND_FAQS = [
  {
    question: 'What is the 1.1 allowance factor?',
    answer:
      'Omni multiplies average demand by 1.1 to include a planning allowance (e.g., losses/contingency). Adjust it under additional parameters if your standard differs.',
  },
  {
    question: 'How is peak demand in L/s derived?',
    answer:
      'Peak-hour ratio × average daily demand (L/day), then divided by 86,400 seconds.',
  },
] as const;
