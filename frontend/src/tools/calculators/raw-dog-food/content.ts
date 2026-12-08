import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const RAW_DOG_FOOD_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const RAW_DOG_FOOD_FAQS = [
  {
    question: 'How much raw food does an adult dog need?',
    answer: 'Omni uses about 2.5% of body weight per day for adults.',
  },
  {
    question: 'Do puppy percentages change with age?',
    answer:
      'Yes: ≤4 mo 8%, ≤6 mo 7%, ≤9 mo 4%, ≤12 mo 3% of body weight.',
  },
] as const;
