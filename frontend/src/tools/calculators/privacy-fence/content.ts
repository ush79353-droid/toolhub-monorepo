import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const PRIVACY_FENCE_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'How Many Privacy Fence Materials?' },
  { id: 'formula', label: 'Posts, Rails, and Pickets' },
  { id: 'faq', label: 'FAQ' },
];

export const PRIVACY_FENCE_FAQS = [
  {
    question: 'How many posts for an 8 m fence at 2 m spacing?',
    answer: 'Five posts and four sections: posts = ceil(8/2) + 1 = 5.',
  },
] as const;
