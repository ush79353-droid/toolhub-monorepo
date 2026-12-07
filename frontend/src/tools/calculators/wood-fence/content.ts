import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const WOOD_FENCE_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'Wood Fence Materials' },
  { id: 'formula', label: 'Posts, Rails, and Pickets' },
  { id: 'faq', label: 'FAQ' },
];

export const WOOD_FENCE_FAQS = [
  {
    question: 'How many 10 cm pickets with 2 cm spacing for a 2 m section?',
    answer: 'ceil(200 / (10 + 2)) = 17 pickets.',
  },
] as const;
