import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const FENCE_ESTIMATE_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'Fence Material Estimate' },
  { id: 'formula', label: 'Posts, Pickets, Concrete' },
  { id: 'faq', label: 'FAQ' },
];

export const FENCE_ESTIMATE_FAQS = [
  {
    question: 'How many posts for a 300 ft fence at 7 ft spacing?',
    answer: 'ceil(300/7)+1 = 44 posts.',
  },
] as const;
